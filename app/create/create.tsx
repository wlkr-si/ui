"use client"

import * as React from "react"
import { useDisplayTheme } from "@/hooks/use-display-theme"
import { useWorkbenchState } from "@/components/workbench/use-workbench-state"
import { Workbench, WorkbenchDivider, WorkbenchPicker } from "@/components/workbench/workbench"
import { fontFaceCss, fontGroups, getFont } from "@/lib/fonts"
import {
  accents, chartSets, checkAccent, grays, normalizeHex, paletteSchema, radii, resolvedAccent, shufflePalette, swatches, themeCss,
  type PaletteValues,
} from "@/lib/palette"
import { Alert } from "@/registry/wlkr/alert"
import { Button } from "@/registry/wlkr/button"
import { Input } from "@/registry/wlkr/input"
import { Segmented } from "@/registry/wlkr/segmented"
import { GetCode } from "./get-code"
import s from "./create.module.css"

/* Create: the workbench with the palette knobs on the rail and a framed page of components as the canvas.
   The canvas is a page of its own in an iframe, so the palette lands on it exactly as it lands on a project:
   the Get Code text is written into it after the theme item's variables, at :root and .dark. */

export type CreateView = { slug: string; name: string }
type Refusal = { hex: string; reason: string; suggestion: string | null }

const STYLE_ID = "wlkr-create-palette"

/** A row of colour dots for a picker. The colours are data being chosen, not the site's own. */
function Dots({ colors }: { colors: readonly string[] }) {
  return <span className={s.dots}>{colors.map((color, i) => <span key={i} className={s.dot} style={{ background: color }} />)}</span>
}

/** "Aa" in a font, at the end of a font field. */
function Sample({ id }: { id: string }) {
  const font = getFont(id)
  return <span className={s.sample} style={{ fontFamily: font && id !== paletteSchema.body.default ? font.family : undefined }}>Aa</span>
}

/** Any colour as hex, with the system's colour picker on the dot. A colour that fails the rules is refused, not applied. */
function AccentHex({ value, refused, onTry, onPreview, describedBy }: {
  value: string
  refused: boolean
  onTry: (hex: string, commit: boolean) => void
  onPreview: (hex: string | null) => void
  describedBy?: string
}) {
  const id = React.useId()
  const [text, setText] = React.useState(value.toUpperCase())
  const colour = React.useRef<HTMLInputElement>(null)
  const [last, setLast] = React.useState(value)
  // Shuffle, the picker or undo change the accent from outside: show it.
  const [wasRefused, setWasRefused] = React.useState(refused)
  if (last !== value) { setLast(value); setText(value.toUpperCase()) }
  // Dismissing a refusal puts the field back on the accent in use.
  if (wasRefused !== refused) { setWasRefused(refused); if (!refused) setText(value.toUpperCase()) }

  React.useEffect(() => {
    const input = colour.current
    if (!input) return
    // The native picker fires input while dragging (a preview) and change once it is set (a commit).
    const commit = () => { onPreview(null); onTry(input.value, true) }
    input.addEventListener("change", commit)
    return () => input.removeEventListener("change", commit)
  }, [onTry, onPreview])

  return <div className={s.hex}>
    <label htmlFor={id} className={s.hexLabel}>Any colour</label>
    <div className={s.hexRow}>
      <span className={s.hexHash} aria-hidden="true">#</span>
      <Input
        id={id}
        size="sm"
        textSize="default"
        tone={refused ? "warning" : "default"}
        className={s.hexInput}
        value={text}
        spellCheck={false}
        autoComplete="off"
        maxLength={7}
        aria-invalid={refused || undefined}
        aria-describedby={describedBy}
        onChange={event => {
          const next = event.target.value.replace(/^#/, "").toUpperCase()
          setText(next)
          if (/^[0-9A-F]{6}$/.test(next)) onTry(next, true)
        }}
        onBlur={() => { if (text && !/^[0-9A-F]{6}$/.test(text)) onTry(text, true) }}
        onKeyDown={event => { if (event.key === "Enter") onTry(text, true) }}
      />
      <input
        ref={colour}
        type="color"
        className={s.hexWell}
        aria-label="Choose the accent with the colour picker"
        value={"#" + value.toLowerCase()}
        onChange={event => onTry(event.target.value, false)}
      />
    </div>
  </div>
}

export function Create({ views: blocks }: { views: CreateView[] }) {
  const state = useWorkbenchState(paletteSchema)
  const { values, shown, set, preview } = state
  const { dark } = useDisplayTheme()
  const [refusal, setRefusal] = React.useState<Refusal | null>(null)
  const refusalId = React.useId()

  const accent = resolvedAccent(values)
  const shownAccent = resolvedAccent(shown)
  const css = React.useMemo(() => themeCss(shown as PaletteValues), [shown])

  /* ---- Accent: every way in goes through the same check ---- */
  const tryAccent = React.useCallback((input: string, commit: boolean) => {
    const hex = normalizeHex(input)
    const check = checkAccent(input, state.values.gray)
    if (!check.ok) {
      setRefusal({ hex: hex ? hex.slice(1).toUpperCase() : input.replace(/^#/, "").toUpperCase(), reason: check.reason, suggestion: check.suggestion })
      if (!commit) preview("accent", null)
      return
    }
    setRefusal(null)
    if (commit) set("accent", hex!.slice(1))
    else preview("accent", hex!.slice(1))
  }, [preview, set, state.values.gray])
  const previewAccent = React.useCallback((hex: string | null) => preview("accent", hex ? hex.replace(/^#/, "").toLowerCase() : null), [preview])

  const onShuffle = React.useCallback(() => { setRefusal(null); state.setMany(shufflePalette(state.values as PaletteValues)) }, [state])
  // A gray change can move the page under an accent; the address and the canvas already fall back, so only clear the notice.
  const setGray = (value: string) => { setRefusal(null); set("gray", value) }

  // A shared link can carry a colour the rules refuse: the canvas keeps WLKR green, and this says why.
  const linked = state.ready ? state.values.accent : null
  React.useEffect(() => {
    if (linked === null || resolvedAccent({ accent: linked, gray: state.values.gray }) !== paletteSchema.accent.default || linked === paletteSchema.accent.default) return
    const check = checkAccent(linked, state.values.gray)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!check.ok) setRefusal({ hex: linked.toUpperCase().slice(0, 12), reason: check.reason, suggestion: check.suggestion })
    // Only the address read on arrival is checked here; later changes go through tryAccent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.ready])

  /* ---- Which page the canvas shows: the components, or one of the blocks ---- */
  const views = React.useMemo(() => [
    { value: "components", label: "Components", src: "/create/preview" },
    ...blocks.map(block => ({ value: block.slug, label: block.name, src: `/blocks/${block.slug}/preview` })),
  ], [blocks])
  const [view, setView] = React.useState("components")
  React.useEffect(() => {
    // The address is outside React and a static page cannot read it before hydrating.
    const wanted = new URLSearchParams(window.location.search).get("view")
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted && views.some(option => option.value === wanted)) setView(wanted)
  }, [views])
  const chooseView = (next: string) => {
    setView(next)
    const url = new URL(window.location.href)
    if (next === "components") url.searchParams.delete("view")
    else url.searchParams.set("view", next)
    window.history.replaceState(null, "", url.pathname + url.search + url.hash)
  }
  const current = views.find(option => option.value === view) ?? views[0]

  /* ---- Writing the palette into the framed page ---- */
  const frame = React.useRef<HTMLIFrameElement>(null)
  const latest = React.useRef({ css, dark })
  const [painted, setPainted] = React.useState(false)
  const paint = React.useCallback(() => {
    const doc = frame.current?.contentDocument
    // Before the framed page loads, the frame holds a blank document; writing there would be lost.
    if (!doc?.body || doc.URL === "about:blank" || doc.readyState === "loading") return false
    const { css, dark } = latest.current
    let style = doc.getElementById(STYLE_ID)
    if (!style) { style = doc.createElement("style"); style.id = STYLE_ID }
    // Last in the document, after the theme item's variables, exactly where a project pastes it.
    if (style.parentNode !== doc.body || style.nextElementSibling?.tagName === "STYLE") doc.body.append(style)
    const text = `${fontFaceCss}\n${css}`
    if (style.textContent !== text) style.textContent = text
    if (dark !== null) {
      doc.documentElement.classList.toggle("dark", dark)
      doc.documentElement.style.colorScheme = dark ? "dark" : "light"
    }
    if (!doc.documentElement.dataset.createKeys) {
      doc.documentElement.dataset.createKeys = "forwarded"
      // The rail's shortcuts listen on this window; keys pressed inside the canvas come up to it, outside text fields.
      doc.addEventListener("keydown", event => {
        if ((event.target as Element | null)?.closest?.("input, textarea, select, [contenteditable=true], [role=menu], [role=dialog]")) return
        window.dispatchEvent(new KeyboardEvent("keydown", { key: event.key, code: event.code, metaKey: event.metaKey, ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey, bubbles: true, cancelable: true }))
      })
    }
    return true
  }, [])
  React.useEffect(() => {
    latest.current = { css, dark }
    // The framed page can finish loading before this page hydrates, when its load event is already gone.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (paint()) setPainted(true)
  }, [css, dark, paint, view])

  const accentOptions = [
    ...accents.map(option => ({ value: option.value, label: option.label, hint: <Dots colors={["#" + option.value]} /> })),
    ...(accents.some(option => option.value === accent) ? [] : [{ value: accent, label: "Your colour", hint: <Dots colors={["#" + accent]} /> }]),
  ]
  const accentName = accents.find(option => option.value === accent)?.label ?? `#${accent.toUpperCase()}`
  const body = getFont(values.body)!

  return <Workbench
    label="Create settings"
    canvasLabel={`Canvas: ${current.label.toLowerCase()} in your palette`}
    ready={state.ready}
    onShuffle={onShuffle}
    history={state}
    controls={<>
      <WorkbenchPicker
        label="Accent"
        value={accent}
        display={accentName}
        options={accentOptions}
        onValueChange={value => { setRefusal(null); set("accent", value) }}
        onPreview={value => preview("accent", value)}
        adornment={<Dots colors={["#" + shownAccent]} />}
      />
      <AccentHex value={accent} refused={refusal !== null} onTry={tryAccent} onPreview={previewAccent} describedBy={refusal ? refusalId : undefined} />
      <WorkbenchPicker
        label="Gray"
        value={values.gray}
        options={grays.map(gray => ({ value: gray.value, label: gray.label, hint: <Dots colors={swatches.gray(gray.value)} /> }))}
        onValueChange={setGray}
        onPreview={value => preview("gray", value)}
        adornment={<Dots colors={swatches.gray(shown.gray)} />}
      />
      <WorkbenchPicker
        label="Chart colours"
        value={values.chart}
        options={chartSets.map(set => ({ value: set.value, label: set.label, hint: <Dots colors={swatches.chart(set.value, "#" + accent, !!dark)} /> }))}
        onValueChange={value => set("chart", value)}
        onPreview={value => preview("chart", value)}
        adornment={<Dots colors={swatches.chart(shown.chart, "#" + shownAccent, !!dark).slice(0, 3)} />}
      />
      <WorkbenchDivider />
      <WorkbenchPicker
        label="Radius"
        value={values.radius}
        options={radii.map(radius => ({ value: radius.value, label: radius.label, hint: radius.hint }))}
        onValueChange={value => set("radius", value)}
        onPreview={value => preview("radius", value)}
        adornment={<span className={s.corner} data-radius={shown.radius} />}
      />
      <WorkbenchDivider />
      <WorkbenchPicker
        label="Heading font"
        value={values.heading}
        display={values.heading === "inherit" ? "Same as body" : undefined}
        options={[{ value: "inherit", label: "Same as body", hint: body.name }, ...fontGroups()]}
        onValueChange={value => set("heading", value)}
        onPreview={value => preview("heading", value)}
        adornment={<Sample id={shown.heading === "inherit" ? shown.body : shown.heading} />}
      />
      <WorkbenchPicker
        label="Body font"
        value={values.body}
        options={fontGroups(["sans", "serif"])}
        onValueChange={value => set("body", value)}
        onPreview={value => preview("body", value)}
        adornment={<Sample id={shown.body} />}
      />
    </>}
    canvas={<div className={s.stage}>
      <iframe
        key={current.src}
        ref={frame}
        src={current.src}
        title={`${current.label}, in your palette`}
        className={s.frame}
        data-painted={painted}
        onLoad={() => setPainted(paint())}
      />
      {refusal && <div className={s.refusal}>
        <Alert
          surface="overlay"
          id={refusalId}
          tone="warning"
          title={`#${refusal.hex} is refused`}
          onDismiss={() => setRefusal(null)}
          action={refusal.suggestion ? <Button size="sm" variant="secondary" onClick={() => tryAccent(refusal.suggestion!, true)}>
            <span className={s.swatchInline} style={{ background: refusal.suggestion }} aria-hidden="true" />Use {refusal.suggestion}
          </Button> : undefined}
        >{refusal.reason} The accent stays {accentName}.</Alert>
      </div>}
      {views.length > 1 && <div className={s.pager}>
        <Segmented
          size="sm"
          aria-label="Canvas page"
          value={current.value}
          onValueChange={value => { setPainted(false); chooseView(value) }}
          options={views.map((option, i) => ({ value: option.value, label: <span title={option.label} className={s.pageNumber}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><span className="sr-only">{option.label}</span></span> }))}
        />
      </div>}
    </div>}
    code={{
      title: "Get Code",
      description: "A theme block to paste after the theme item. The page address keeps these settings as well.",
      content: <GetCode values={values as PaletteValues} />,
    }}
    codeMode="sheet"
  />
}
