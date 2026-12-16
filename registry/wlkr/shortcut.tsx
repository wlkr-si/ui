"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, ease, media, press, radius, space, text, weight } from "./tokens.stylex"

export type ShortcutProps = Omit<React.ComponentProps<"kbd">, "children" | "style"> & {
  /** A combo such as `"mod+k"`, `"shift+?"` or `"escape"`. `mod` is ⌘ on Apple platforms, Ctrl elsewhere. */
  keys: string
  /** When given, the combo is listened for on `window` and this runs each time it lands. */
  onTrigger?: (event: KeyboardEvent) => void
  /** Cancel the browser's default for the combo. Defaults to true when `onTrigger` is set. */
  preventDefault?: boolean
  /** Also fire while typing in a field. Combos with mod, ctrl or alt always fire. */
  allowInInputs?: boolean
  disabled?: boolean
  size?: "sm" | "md"
  /** Where the shortcut sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Shortcut has. Everything else comes from the tokens. */
const local = {
  /** How far a pressed cap mixes toward the text colour. */
  pressedFill: "11%",
}

// A page that sets data-wlkr-platform on the root element before paint gets the right caps from the first frame;
// otherwise the script picks after hydration.
const appleRoot = ":is(:root[data-wlkr-platform=apple] *)"
const otherRoot = ":is(:root[data-wlkr-platform=other] *)"

const styles = stylex.create({
  root: {
    display: "inline-grid",
    flex: "none",
    margin: 0,
    verticalAlign: "middle",
    fontFamily: "inherit",
    fontSize: text.xs,
    fontWeight: weight.medium,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
  rootSm: { fontSize: text["2xs"] },
  hidden: { display: "none" },
  /** Both platforms' caps share one cell, so the shortcut is the same width whichever shows. */
  caps: {
    gridArea: "1 / 1",
    display: "inline-flex",
    alignItems: "center",
    justifySelf: "end",
    gap: space["0_5"],
  },
  /** The caps this device shows. Hidden when the root says the page runs on the other platform. */
  appleCaps: { visibility: { default: null, [otherRoot]: "hidden" } },
  otherCaps: { visibility: { default: null, [appleRoot]: "hidden" } },
  /** The other platform's caps, kept only for their width. Shown when the root says the page runs there. */
  appleGhost: { visibility: { default: "hidden", [appleRoot]: "visible" } },
  otherGhost: { visibility: { default: "hidden", [otherRoot]: "visible" } },
  key: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    blockSize: space[5],
    minInlineSize: space[5],
    paddingBlock: 0,
    paddingInline: space[1],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: radius.xs,
    backgroundColor: "transparent",
    color: color.contentTertiary,
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    whiteSpace: "nowrap",
    transitionProperty: { default: "color, background-color, border-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  keySm: { blockSize: space[4], minInlineSize: space[4] },
  pressed: {
    borderColor: color.borderStrong,
    color: color.contentPrimary,
    backgroundColor: `color-mix(in srgb, ${color.surfaceRaised}, ${color.contentPrimary} ${local.pressedFill})`,
    transform: { default: `scale(${press.scale})`, [media.reducedMotion]: "none" },
  },
  triggered: { borderColor: color.brand, backgroundColor: color.brand, color: color.brandInk },
  sr: { position: "absolute", width: "1px", height: "1px", margin: "-1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})

const modifierKeys: Record<string, string> = { meta: "Meta", ctrl: "Control", alt: "Alt", shift: "Shift" }
const aliases: Record<string, string> = { cmd: "meta", command: "meta", control: "ctrl", option: "alt", opt: "alt", esc: "escape", return: "enter", up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright", del: "delete" }
const symbols: Record<string, [string, string]> = {
  shift: ["⇧", "Shift"], enter: ["↵", "Enter"], backspace: ["⌫", "Backspace"], tab: ["⇥", "Tab"], escape: ["Esc", "Escape"],
  arrowup: ["↑", "Up arrow"], arrowdown: ["↓", "Down arrow"], arrowleft: ["←", "Left arrow"], arrowright: ["→", "Right arrow"],
  "?": ["?", "Question mark"], "/": ["/", "Slash"], ".": [".", "Period"], ",": [",", "Comma"], "+": ["+", "Plus"], "-": ["-", "Minus"],
}

function parse(keys: string, apple: boolean) {
  const parts = String(keys ?? "").toLowerCase().replace(/\s+/g, "").split("+")
  const tokens: string[] = []
  parts.forEach((part, index) => {
    if (part) tokens.push(part === "mod" ? (apple ? "meta" : "ctrl") : aliases[part] ?? part)
    else if (index === parts.length - 1 && index > 0) tokens.push("+")
  })
  return [...new Set(tokens)].slice(0, 8)
}

function label(token: string, apple: boolean): [string, string?] {
  if (token === "meta") return ["⌘", "Command"]
  if (token === "ctrl") return apple ? ["⌃", "Control"] : ["Ctrl"]
  if (token === "alt") return apple ? ["⌥", "Option"] : ["Alt"]
  if (token === "space") return ["Space"]
  return symbols[token] ?? [token.length === 1 ? token.toUpperCase() : token[0].toUpperCase() + token.slice(1)]
}

function matchesKey(event: KeyboardEvent, key: string) {
  const pressed = typeof event.key === "string" ? event.key.toLowerCase() : ""
  if (pressed === key || (key === "space" && pressed === " ")) return true
  if (/^[a-z0-9]$/.test(pressed)) return false
  if (/^[a-z]$/.test(key)) return event.code === `Key${key.toUpperCase()}`
  return /^[0-9]$/.test(key) && event.code === `Digit${key}`
}

function isEditable(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
}

const subscribe = () => () => {}
function detectApple() {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } }
  return /mac|iphone|ipad|ipod/i.test(nav.userAgentData?.platform || nav.platform || nav.userAgent)
}

/** Live keycaps: platform-correct symbols that press with the real keys and flash when the combo lands. */
export function Shortcut({ keys, onTrigger, preventDefault, allowInInputs = false, disabled = false, size = "md", className, xstyle, ...props }: ShortcutProps) {
  const apple = React.useSyncExternalStore(subscribe, detectApple, () => false)
  const tokens = React.useMemo(() => parse(keys, apple), [keys, apple])
  const otherTokens = React.useMemo(() => parse(keys, !apple), [keys, apple])
  const glyphs = (list: string[], forApple: boolean) => list.map(token => label(token, forApple)[0])
  const ghost = glyphs(otherTokens, !apple)
  const showGhost = ghost.join(" ") !== glyphs(tokens, apple).join(" ")
  const [pressed, setPressed] = React.useState(0)
  const [triggered, setTriggered] = React.useState(false)
  const triggerRef = React.useRef(onTrigger)
  const flashTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hasTrigger = Boolean(onTrigger)
  const cancelDefault = preventDefault ?? hasTrigger

  React.useEffect(() => { triggerRef.current = onTrigger })
  React.useEffect(() => () => clearTimeout(flashTimer.current), [])

  React.useEffect(() => {
    if (disabled || tokens.length === 0) return
    const main = tokens.find(token => !(token in modifierKeys))
    const strong = tokens.some(token => token === "meta" || token === "ctrl" || token === "alt")
    const shiftImplied = main !== undefined && main.length === 1 && !/[a-z0-9]/.test(main)
    let releaseTimer: ReturnType<typeof setTimeout> | undefined
    const clearAll = () => { clearTimeout(releaseTimer); setPressed(0) }
    const capIndex = (event: KeyboardEvent) => {
      const modifier = Object.keys(modifierKeys).find(name => modifierKeys[name] === event.key)
      if (modifier) return tokens.indexOf(modifier)
      return main !== undefined && matchesKey(event, main) ? tokens.indexOf(main) : -1
    }
    const comboMatches = (event: KeyboardEvent) => main !== undefined && matchesKey(event, main)
      && event.metaKey === tokens.includes("meta") && event.ctrlKey === tokens.includes("ctrl") && event.altKey === tokens.includes("alt")
      && (event.shiftKey === tokens.includes("shift") || (shiftImplied && !tokens.includes("shift")))
    const down = (event: KeyboardEvent) => {
      if (event.isComposing || document.visibilityState !== "visible") return
      if (!allowInInputs && !strong && isEditable(event.target)) return
      const index = capIndex(event)
      if (index >= 0) {
        setPressed(bits => bits | (1 << index))
        if (tokens[index] === main) {
          clearTimeout(releaseTimer)
          releaseTimer = setTimeout(() => setPressed(bits => bits & ~(1 << index)), 1000)
        }
      }
      if (!hasTrigger || !comboMatches(event)) return
      if (cancelDefault) event.preventDefault()
      if (event.repeat) return
      setTriggered(true)
      clearTimeout(flashTimer.current)
      flashTimer.current = setTimeout(() => setTriggered(false), 450)
      triggerRef.current?.(event)
    }
    const up = (event: KeyboardEvent) => {
      if (event.key === "Meta") return clearAll()
      const index = capIndex(event)
      if (index >= 0) setPressed(bits => bits & ~(1 << index))
    }
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    window.addEventListener("blur", clearAll)
    document.addEventListener("visibilitychange", clearAll)
    return () => {
      window.removeEventListener("keydown", down)
      window.removeEventListener("keyup", up)
      window.removeEventListener("blur", clearAll)
      document.removeEventListener("visibilitychange", clearAll)
      clearAll()
    }
  }, [tokens, disabled, allowInInputs, hasTrigger, cancelDefault])

  const sm = size === "sm"
  const flash = !disabled && triggered
  const keyStyle = (on: boolean) => stylex.props(styles.key, sm && styles.keySm, on && styles.pressed, flash && styles.triggered)
  const sx = stylex.props(styles.root, sm && styles.rootSm, props.hidden && styles.hidden, xstyle)
  return <kbd {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-size={sm ? "sm" : "md"} data-triggered={flash}>
    <span {...stylex.props(styles.caps, showGhost && (apple ? styles.appleCaps : styles.otherCaps))} data-platform={showGhost ? (apple ? "apple" : "other") : undefined}>{tokens.map((token, index) => {
      const [glyph, name] = label(token, apple)
      const on = !disabled && (pressed & (1 << index)) !== 0
      return <React.Fragment key={token}>
        {index > 0 && " "}
        <kbd {...keyStyle(on)} data-pressed={on}>
          {name ? <><span aria-hidden="true">{glyph}</span><span {...stylex.props(styles.sr)}>{name}</span></> : glyph}
        </kbd>
      </React.Fragment>
    })}</span>
    {showGhost && <span {...stylex.props(styles.caps, apple ? styles.otherGhost : styles.appleGhost)} data-platform={apple ? "other" : "apple"} data-alternate="" aria-hidden="true">
      {ghost.map((glyph, index) => <React.Fragment key={index}>{index > 0 && " "}<kbd {...keyStyle(false)}>{glyph}</kbd></React.Fragment>)}
    </span>}
  </kbd>
}
