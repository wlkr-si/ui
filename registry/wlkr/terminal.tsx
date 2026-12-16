"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type TerminalLine =
  | { type: "command"; text: string }
  | { type: "output"; text: string; tone?: "default" | "muted" | "success" | "error" }

export type TerminalProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "title" | "style"> & {
  /** The session, in order. Output text may hold "\n" for several rows. */
  lines: TerminalLine[]
  /** Small label in the top row, e.g. "zsh — wlkr/ui". */
  title?: string
  prompt?: string
  /** Milliseconds per typed character, 5–200, with a small steady variation. */
  typeSpeed?: number
  /** Milliseconds between output rows, 0–2000. */
  lineDelay?: number
  /** Milliseconds before the first keystroke, 0–10000. */
  startDelay?: number
  /** Wait about 2.4s at the end, clear and replay. */
  loop?: boolean
  /** "view" starts once 30% is visible; "mount" starts straight away. */
  trigger?: "view" | "mount"
  /** Finished command rows show a button that copies the command. */
  copyable?: boolean
  /** Accessible name for the terminal. */
  label?: string
  /** Where the terminal sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Row = { kind: "command" | "output"; text: string; tone: keyof typeof tones; length: number }
type Position = { shown: number; typed: number }

const ENTER_MS = 320
const PROMPT_MS = 560
const LOOP_MS = 2400
const TONES = ["muted", "success", "error"]

/** Values only Terminal has. Terminal keeps its own fallbacks, so it renders without the WLKR theme. Its colours and
 *  font are written in place in the styles, because StyleX's lint wants literals there: the surface is
 *  var(--control-surface, var(--muted, #f3f3f3)), ink var(--foreground, currentColor), muted text
 *  var(--muted-foreground, #696969), the rule var(--border, #dedede), success var(--success, #087d3d), errors
 *  var(--destructive, #b42318) and the focus ring var(--ring, currentColor). */
const local = {
  size: "13px",
  leading: 1.7,
  ring: "2px",
  ringGap: "4px",
  buttonRingGap: "3px",
  headGap: "12px",
  headHeight: "36px",
  headPadStart: "20px",
  headPadEnd: "10px",
  headSize: "11px",
  headLeading: 1.4,
  hairline: "1px",
  skipHeight: "24px",
  skipPad: "10px",
  skipReach: "-10px",
  copyReach: "-11px",
  body: "20px",
  rowHeight: "1.7em",
  commandRoom: "30px",
  caretHeight: "1.15em",
  caretDrop: "-.2em",
  blink: "1.06s",
  copy: "22px",
  copyTop: "calc(.85em - 11px)",
  copyFade: "120ms",
  copyEase: "cubic-bezier(.2,.7,.2,1)",
  touchCopy: 0.7,
}

const blink = stylex.keyframes({ "50%": { opacity: 0 } })

const hoverOnly = "@media (hover: hover)"
const touchOnly = "@media (hover: none)"

const button = {
  position: "relative",
  flex: "none",
  padding: 0,
  borderWidth: 0,
  borderStyle: "none",
  borderColor: "currentcolor",
  borderRadius: 0,
  backgroundColor: "transparent",
  backgroundImage: "none",
  fontFamily: "inherit",
  fontSize: "inherit",
  fontWeight: "inherit",
  fontStyle: "inherit",
  lineHeight: "inherit",
  color: { default: "var(--muted-foreground, #696969)", [hoverOnly]: { default: "var(--muted-foreground, #696969)", ":hover": "var(--foreground, currentColor)" } },
  cursor: "pointer",
  touchAction: "manipulation",
  outlineWidth: { default: null, ":focus-visible": local.ring },
  outlineStyle: { default: null, ":focus-visible": "solid" },
  outlineColor: { default: null, ":focus-visible": "var(--ring, currentColor)" },
  outlineOffset: { default: null, ":focus-visible": local.buttonRingGap },
} as const

const styles = stylex.create({
  root: {
    position: "relative",
    display: "block",
    backgroundColor: "var(--control-surface, var(--muted, #f3f3f3))",
    color: "var(--foreground, currentColor)",
    borderRadius: 0,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: local.size,
    lineHeight: local.leading,
    textAlign: "left",
    cursor: "default",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--ring, currentColor)" },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: local.headGap,
    minHeight: local.headHeight,
    paddingTop: 0,
    paddingRight: local.headPadEnd,
    paddingBottom: 0,
    paddingLeft: local.headPadStart,
    borderBottomWidth: local.hairline,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--border, #dedede)",
    fontSize: local.headSize,
    lineHeight: local.headLeading,
    color: "var(--muted-foreground, #696969)",
  },
  title: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  skip: {
    ...button,
    height: local.skipHeight,
    marginLeft: "auto",
    paddingBlock: 0,
    paddingInline: local.skipPad,
    visibility: { default: null, [media.reducedMotion]: "hidden" },
    "::before": { content: "''", position: "absolute", insetBlock: local.skipReach, insetInline: 0 },
  },
  body: { display: "grid", padding: local.body },
  /** The invisible full transcript and the live rows share one grid cell, so the box holds its final height. */
  cell: { gridArea: "1 / 1", minWidth: 0 },
  sizer: { visibility: "hidden" },
  row: { position: "relative", minHeight: local.rowHeight, whiteSpace: "pre-wrap", overflowWrap: "anywhere" },
  command: { paddingRight: local.commandRoom },
  prompt: { marginRight: "1ch", color: "var(--muted-foreground, #696969)" },
  default: { color: "color-mix(in srgb, var(--foreground, currentColor) 80%, transparent)" },
  muted: { color: "var(--muted-foreground, #696969)" },
  success: { color: "var(--success, #087d3d)" },
  error: { color: "var(--destructive, #b42318)" },
  caret: {
    display: "inline-block",
    width: "1ch",
    height: local.caretHeight,
    verticalAlign: local.caretDrop,
    backgroundColor: "var(--foreground, currentColor)",
  },
  blinking: {
    animationName: { default: blink, [media.reducedMotion]: "none" },
    animationDuration: local.blink,
    animationTimingFunction: "steps(1)",
    animationIterationCount: "infinite",
  },
  copy: {
    ...button,
    position: "absolute",
    top: local.copyTop,
    right: 0,
    display: "grid",
    placeItems: "center",
    width: local.copy,
    height: local.copy,
    /** Hidden until the row is hovered or the button has focus; faintly there on touch screens. */
    opacity: {
      default: 0,
      ":focus-visible": 1,
      [hoverOnly]: { default: 0, ":focus-visible": 1, [stylex.when.ancestor(":hover")]: 1 },
      [touchOnly]: { default: local.touchCopy, ":focus-visible": 1 },
    },
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.copyFade,
    // valid-styles reads a timing function only from a string or template literal.
    transitionTimingFunction: `${local.copyEase}`,
    "::before": { content: "''", position: "absolute", inset: local.copyReach },
  },
  copied: {
    opacity: 1,
    color: { default: "var(--success, #087d3d)", [hoverOnly]: { default: "var(--success, #087d3d)", ":hover": "var(--foreground, currentColor)" } },
  },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
  },
})

const tones = { command: null, default: styles.default, muted: styles.muted, success: styles.success, error: styles.error } as const

const clamp = (value: unknown, min: number, max: number, fallback: number) => typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback
const motionQuery = "(prefers-reduced-motion: reduce)"
const subscribeMotion = (notify: () => void) => { const query = window.matchMedia(motionQuery); query.addEventListener("change", notify); return () => query.removeEventListener("change", notify) }

function toRows(lines: TerminalLine[]): Row[] {
  return lines.flatMap((line): Row[] => {
    if (!line || typeof line.text !== "string") return []
    if (line.type === "command") return [{ kind: "command", text: line.text, tone: "command", length: Array.from(line.text).length }]
    const tone = line.tone && TONES.includes(line.tone) ? line.tone as Row["tone"] : "default"
    return line.text.split("\n").map(text => ({ kind: "output", text, tone, length: 0 }))
  })
}

/** A terminal session that plays itself: commands type out behind a block caret, output lands a row at a time. */
export function Terminal({ lines, title, prompt = "$", typeSpeed = 38, lineDelay = 110, startDelay = 300, loop = false, trigger = "view", copyable = true, label = "Terminal session", className, xstyle, onClick, onKeyDown, ...props }: TerminalProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const controls = React.useRef<(() => void) | null>(null)
  const reduced = React.useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false)
  const source = JSON.stringify(Array.isArray(lines) ? lines : [])
  const rows = toRows(JSON.parse(source) as TerminalLine[])
  const speed = clamp(typeSpeed, 5, 200, 38), gap = clamp(lineDelay, 0, 2000, 110), wait = clamp(startDelay, 0, 10000, 300)
  const key = `${source}|${speed}|${gap}|${wait}|${loop}|${trigger}|${reduced}`
  const [frame, setFrame] = React.useState({ key, shown: 0, typed: 0 })
  const [copied, setCopied] = React.useState<number | null>(null)
  const position: Position = reduced ? { shown: rows.length, typed: 0 } : frame.key === key ? frame : { shown: 0, typed: 0 }
  const finished = position.shown >= rows.length

  React.useEffect(() => {
    const element = root.current
    const rows = toRows(JSON.parse(source) as TerminalLine[])
    if (!element || reduced || !rows.length) return
    let pos: Position = { shown: 0, typed: 0 }
    let timer: ReturnType<typeof setTimeout> | undefined
    let started = trigger === "mount", visible = false, held = false
    const running = () => started && visible && !held && !document.hidden
    const commit = () => setFrame({ key, ...pos })
    function delay() {
      const row = rows[pos.shown]
      if (!row) return loop ? LOOP_MS : null
      if (row.kind === "output") return gap
      if (pos.typed >= row.length) return ENTER_MS
      if (pos.typed > 0) return speed * (.6 + ((pos.typed * 7 + row.length) % 9) / 10)
      return pos.shown === 0 ? wait : PROMPT_MS
    }
    function advance() {
      timer = undefined
      const row = rows[pos.shown]
      if (!row) pos = { shown: 0, typed: 0 }
      else if (row.kind === "command" && pos.typed < row.length) pos = { shown: pos.shown, typed: pos.typed + 1 }
      else pos = { shown: pos.shown + 1, typed: 0 }
      commit()
      sync()
    }
    function sync() {
      if (!running()) { clearTimeout(timer); timer = undefined; return }
      const next = timer ? null : delay()
      if (next !== null) timer = setTimeout(advance, next)
    }
    controls.current = () => {
      clearTimeout(timer)
      timer = undefined
      const done = pos.shown >= rows.length
      pos = done ? { shown: 0, typed: 0 } : { shown: rows.length, typed: 0 }
      held = !done
      started = true
      commit()
      sync()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (entry.intersectionRatio >= .3) started = true
      sync()
    }, { threshold: [0, .3] })
    observer.observe(element)
    document.addEventListener("visibilitychange", sync)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
      controls.current = null
    }
  }, [source, key, speed, gap, wait, loop, trigger, reduced])

  React.useEffect(() => {
    if (copied === null) return
    const timer = setTimeout(() => setCopied(null), 1400)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy(index: number, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(index)
    } catch {
      setCopied(null)
    }
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    onClick?.(event)
    if (event.defaultPrevented || (event.target as Element).closest("button") || window.getSelection()?.toString()) return
    controls.current?.()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return
    event.preventDefault()
    controls.current?.()
  }

  const caret = (solid: boolean) => <span {...stylex.props(styles.caret, !solid && styles.blinking)} data-solid={solid} />
  const promptMark = prompt ? <span {...stylex.props(styles.prompt)}>{prompt}</span> : null
  function line(row: Row, index: number, live: boolean, typed = row.length) {
    const text = typed < row.length ? Array.from(row.text).slice(0, typed).join("") : row.text
    const done = live && typed >= row.length && index < position.shown
    return (
      <div key={index} {...stylex.props(styles.row, row.kind === "command" && styles.command, tones[row.tone], stylex.defaultMarker())} data-kind={row.kind} data-tone={row.tone}>
        <span aria-hidden={live || undefined}>{row.kind === "command" && promptMark}{text}{live && index === position.shown && caret(typed > 0)}</span>
        {done && copyable && row.kind === "command" && (
          <button type="button" {...stylex.props(styles.copy, copied === index && styles.copied)} data-copied={copied === index} aria-label={copied === index ? "Copied" : `Copy ${row.text}`} onClick={() => copy(index, row.text)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
              {copied === index ? <path d="m5 12 4 4L19 6" /> : <><rect x="8" y="8" width="12" height="12" /><path d="M16 8V4H4v12h4" /></>}
            </svg>
          </button>
        )}
      </div>
    )
  }

  const current = rows[position.shown]
  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...props} ref={root} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} role="group" aria-label={label} tabIndex={0} data-finished={finished} onClick={handleClick} onKeyDown={handleKeyDown}>
      <div {...stylex.props(styles.head)}>
        {title && <span {...stylex.props(styles.title)}>{title}</span>}
        <button type="button" {...stylex.props(styles.skip)} aria-label={finished ? "Replay session" : "Skip to the end"} onClick={() => controls.current?.()}>{finished ? "Replay" : "Skip"}</button>
      </div>
      <div {...stylex.props(styles.sr)}>{rows.map((row, index) => <div key={index}>{row.kind === "command" && prompt ? `${prompt} ${row.text}` : row.text}</div>)}</div>
      <div {...stylex.props(styles.body)}>
        <div {...stylex.props(styles.cell, styles.sizer)} aria-hidden="true">
          {rows.map((row, index) => line(row, index, false))}
          <div {...stylex.props(styles.row, styles.command)} data-kind="command">{promptMark}{caret(true)}</div>
        </div>
        <div {...stylex.props(styles.cell)}>
          {rows.slice(0, position.shown).map((row, index) => line(row, index, true))}
          {current?.kind === "command" && line(current, position.shown, true, position.typed)}
          {finished && <div {...stylex.props(styles.row, styles.command)} data-kind="command" aria-hidden="true">{promptMark}{caret(false)}</div>}
        </div>
      </div>
    </div>
  )
}
