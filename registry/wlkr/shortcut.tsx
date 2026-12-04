"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type ShortcutProps = Omit<React.ComponentProps<"kbd">, "children"> & {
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
}

const styles = `
.wlkr-shortcut {
  --wlkr-shortcut-key: var(--wlkr-space-5);
  --wlkr-shortcut-text: var(--wlkr-text-xs);
  display: inline-grid; flex: none; margin: 0; vertical-align: middle;
  font-family: inherit; font-size: var(--wlkr-shortcut-text); font-weight: var(--wlkr-weight-medium); line-height: 1;
  font-variant-numeric: tabular-nums;
}
.wlkr-shortcut[data-size=sm] { --wlkr-shortcut-key: var(--wlkr-space-4); --wlkr-shortcut-text: var(--wlkr-text-2xs); }
.wlkr-shortcut[hidden] { display: none; }
/* Both platforms' caps share one cell, so the shortcut is the same width whichever shows. A page that sets
   data-wlkr-platform on the root before paint gets the right caps from the first frame; otherwise the script picks. */
.wlkr-shortcut-caps { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-self: end; gap: var(--wlkr-space-0_5); }
.wlkr-shortcut-caps[data-alternate] { visibility: hidden; }
:root[data-wlkr-platform=apple] .wlkr-shortcut-caps[data-platform=apple],
:root[data-wlkr-platform=other] .wlkr-shortcut-caps[data-platform=other] { visibility: visible; }
:root[data-wlkr-platform=apple] .wlkr-shortcut-caps[data-platform=other],
:root[data-wlkr-platform=other] .wlkr-shortcut-caps[data-platform=apple] { visibility: hidden; }
.wlkr-shortcut-key {
  box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center;
  height: var(--wlkr-shortcut-key); min-width: var(--wlkr-shortcut-key); padding: 0 var(--wlkr-space-1);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-xs);
  background: var(--wlkr-surface-raised); color: var(--wlkr-content-secondary);
  font: inherit; white-space: nowrap;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), border-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-shortcut-key[data-pressed=true] {
  border-color: var(--wlkr-border-strong); color: var(--wlkr-content-primary);
  background: color-mix(in srgb, var(--wlkr-surface-raised), var(--wlkr-content-primary) 11%);
  transform: scale(var(--wlkr-press-scale));
}
.wlkr-shortcut[data-triggered=true] .wlkr-shortcut-key { border-color: var(--wlkr-brand); background: var(--wlkr-brand); color: var(--wlkr-brand-ink); }
.wlkr-shortcut-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) {
  .wlkr-shortcut-key { transition: none; }
  .wlkr-shortcut-key[data-pressed=true] { transform: none; }
}
`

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
export function Shortcut({ keys, onTrigger, preventDefault, allowInInputs = false, disabled = false, size = "md", className, ...props }: ShortcutProps) {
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

  return <>
    <style href="wlkr-shortcut" precedence="default">{styles}</style>
    <kbd {...props} className={cn("wlkr-shortcut", className)} data-size={size === "sm" ? "sm" : "md"} data-triggered={!disabled && triggered}>
      <span className="wlkr-shortcut-caps" data-platform={showGhost ? (apple ? "apple" : "other") : undefined}>{tokens.map((token, index) => {
        const [glyph, name] = label(token, apple)
        return <React.Fragment key={token}>
          {index > 0 && " "}
          <kbd className="wlkr-shortcut-key" data-pressed={!disabled && (pressed & (1 << index)) !== 0}>
            {name ? <><span aria-hidden="true">{glyph}</span><span className="wlkr-shortcut-sr">{name}</span></> : glyph}
          </kbd>
        </React.Fragment>
      })}</span>
      {showGhost && <span className="wlkr-shortcut-caps" data-platform={apple ? "other" : "apple"} data-alternate="" aria-hidden="true">
        {ghost.map((glyph, index) => <React.Fragment key={index}>{index > 0 && " "}<kbd className="wlkr-shortcut-key">{glyph}</kbd></React.Fragment>)}
      </span>}
    </kbd>
  </>
}
