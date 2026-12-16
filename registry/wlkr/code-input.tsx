"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, disabled as faded, focus, media, space, text, weight } from "./tokens.stylex"

/** Values only CodeInput has. Everything else comes from the tokens. Timing curves are passed as template strings
 *  below, because the StyleX lint only reads literals for timing functions. */
const local = {
  rowHeight: "52px",
  line: "2px",
  caretWidth: "12px",
  caretHeight: "55%",
  dashSlot: "12px",
  curve: "cubic-bezier(.2,.7,.2,1)",
  drop: "180ms",
  dropFrom: "-8px",
  dropOver: "1px",
  blink: "1s",
  blinkDelay: "500ms",
  shake: "320ms",
  wave: "420ms",
  /** Each cell's wave starts this much after the one before. */
  waveStep: "60ms",
  waveLift: "-3px",
  /** Holds the autofill background off for good. */
  autofillHold: "99999s",
}

const drop = stylex.keyframes({
  "0%": { opacity: 0, transform: `translateY(${local.dropFrom})` },
  "60%": { opacity: 1, transform: `translateY(${local.dropOver})` },
  "100%": { transform: "none" },
})
const blink = stylex.keyframes({
  "0%": { opacity: 1 },
  "50%": { opacity: 0 },
})
const shake = stylex.keyframes({
  "0%": { transform: "none" },
  "20%": { transform: "translateX(-6px)" },
  "40%": { transform: "translateX(5px)" },
  "60%": { transform: "translateX(-3px)" },
  "80%": { transform: "translateX(2px)" },
  "100%": { transform: "none" },
})
const waveLine = stylex.keyframes({
  "0%": { backgroundColor: color.contentPrimary },
  "35%": { backgroundColor: color.brand, transform: "scaleY(3)" },
  "100%": { transform: "none" },
})
const waveChar = stylex.keyframes({
  "0%": { color: color.contentPrimary },
  "35%": { color: color.success, transform: `translateY(${local.waveLift})` },
  "100%": { transform: "none" },
})

const waveDelay = `calc(var(--wlkr-code-input-i, 0) * ${local.waveStep})`

const styles = stylex.create({
  root: { display: "block", width: "100%", color: color.contentPrimary },
  /** As wide as the cells need, and no wider. */
  fit: (width: string) => ({ maxWidth: width }),
  row: { position: "relative", height: local.rowHeight },
  native: {
    position: "absolute",
    inset: 0,
    zIndex: 1,
    width: "100%",
    height: "100%",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    outlineWidth: { default: 0, ":focus-visible": focus.width },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineColor: { default: "currentColor", ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": space[1] },
    backgroundColor: "transparent",
    backgroundImage: "none",
    color: "transparent",
    WebkitTextFillColor: "transparent",
    caretColor: "transparent",
    fontSize: text.lg,
    cursor: "text",
    transitionProperty: { default: null, ":-webkit-autofill": "background-color" },
    transitionDuration: { default: null, ":-webkit-autofill": local.autofillHold },
    transitionDelay: { default: null, ":-webkit-autofill": local.autofillHold },
    "::selection": { backgroundColor: "transparent" },
  },
  nativeDisabled: { cursor: "not-allowed" },
  cells: { display: "flex", gap: space[2], height: "100%" },
  cellsDisabled: { opacity: faded.opacity },
  cellsShake: {
    animationName: { default: shake, [media.reducedMotion]: "none" },
    animationDuration: local.shake,
    animationTimingFunction: `${local.curve}`,
  },
  cell: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    flex: "1 1 0",
    minWidth: 0,
    height: "100%",
    fontSize: text["2xl"],
    fontWeight: weight.medium,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: "\"tnum\"",
    "::after": {
      content: "''",
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: local.line,
      backgroundColor: color.borderDefault,
      transformOrigin: "50% 100%",
    },
  },
  /** Where the success wave is in the row. */
  order: (index: string) => ({ "--wlkr-code-input-i": index }),
  cellActive: { "::after": { backgroundColor: color.contentPrimary } },
  cellError: { color: color.danger, "::after": { backgroundColor: color.danger } },
  cellSuccess: {
    color: color.success,
    "::after": {
      backgroundColor: color.brand,
      animationName: { default: waveLine, [media.reducedMotion]: "none" },
      animationDuration: local.wave,
      animationTimingFunction: `${local.curve}`,
      animationDelay: waveDelay,
      animationFillMode: "backwards",
    },
  },
  dash: {
    flex: `0 0 ${local.dashSlot}`,
    display: "grid",
    placeItems: "center",
    "::before": { content: "''", width: space[2], height: local.line, backgroundColor: color.contentSecondary },
  },
  caret: {
    width: local.caretWidth,
    height: local.caretHeight,
    backgroundColor: color.contentPrimary,
    animationName: { default: blink, [media.reducedMotion]: "none" },
    animationDuration: local.blink,
    animationTimingFunction: "steps(1,end)",
    animationDelay: local.blinkDelay,
    animationIterationCount: "infinite",
  },
  /** The caret stops blinking while the field is off screen. */
  paused: { animationPlayState: "paused" },
  char: {
    display: "block",
    animationName: { default: drop, [media.reducedMotion]: "none" },
    animationDuration: local.drop,
    animationTimingFunction: `${local.curve}`,
  },
  charSuccess: {
    animationName: { default: waveChar, [media.reducedMotion]: "none" },
    animationDuration: local.wave,
    animationDelay: waveDelay,
    animationFillMode: "backwards",
  },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clip: "rect(0,0,0,0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const MESSAGES = { error: "Incorrect code", success: "Code accepted" } as const

function sanitize(text: string, mode: "numeric" | "alphanumeric", length: number) {
  const cleaned = text.replace(/[\s-]/g, "")
  const kept = mode === "alphanumeric" ? cleaned.toUpperCase().replace(/[^A-Z0-9]/g, "") : cleaned.replace(/[^0-9]/g, "")
  return kept.slice(0, length)
}

export type CodeInputProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "style"> & {
  /** Accessible name for the field, e.g. "Verification code". */
  label: string
  /** Number of cells, 3–12. */
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires once when typing, paste or autofill fills the last cell. */
  onComplete?: (value: string) => void
  /** `alphanumeric` accepts A–Z and 0–9 and uppercases. */
  mode?: "numeric" | "alphanumeric"
  /** Cell counts per group, e.g. `[3, 3]`. Ignored unless they sum to `length`. */
  groups?: number[]
  status?: "idle" | "error" | "success"
  disabled?: boolean
  autoFocus?: boolean
  /** Form field name for the real input. */
  name?: string
  /** Where the field sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** A one-time-code field: one real input under a row of presentational cells with a block caret. */
export function CodeInput({ label, length = 6, value, defaultValue = "", onValueChange, onComplete, mode = "numeric", groups, status = "idle", disabled = false, autoFocus, name, className, xstyle, ...props }: CodeInputProps) {
  const size = Number.isFinite(length) ? Math.min(12, Math.max(3, Math.round(length))) : 6
  const [inner, setInner] = React.useState(() => sanitize(String(defaultValue ?? ""), mode, size))
  const [focused, setFocused] = React.useState(false)
  const [onScreen, setOnScreen] = React.useState(true)
  const root = React.useRef<HTMLDivElement>(null)
  const code = sanitize(value !== undefined ? String(value ?? "") : inner, mode, size)

  React.useEffect(() => {
    const element = root.current
    if (!element || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const validGroups = Array.isArray(groups) && groups.length > 1 && groups.every(group => Number.isInteger(group) && group > 0) && groups.reduce((sum, group) => sum + group, 0) === size
  const breaks = new Set<number>()
  if (validGroups) groups.slice(0, -1).reduce((end, group) => { breaks.add(end + group); return end + group }, 0)
  const fullWidth = size * 44 + (size - 1) * 8 + breaks.size * 20

  function update(text: string) {
    const next = sanitize(text, mode, size)
    if (next === code) return
    if (value === undefined) setInner(next)
    onValueChange?.(next)
    if (next.length === size && code.length < size) onComplete?.(next)
  }

  function caretToEnd(element: HTMLInputElement) {
    const end = element.value.length
    if (element.selectionStart === element.selectionEnd && element.selectionStart !== end) element.setSelectionRange(end, end)
  }

  const message = status === "error" || status === "success" ? MESSAGES[status] : code.length === size ? "Code complete" : ""
  const cells: React.ReactNode[] = []
  for (let index = 0; index < size; index++) {
    if (breaks.has(index)) cells.push(<span key={`gap-${index}`} {...stylex.props(styles.dash)} />)
    const char = code[index]
    const active = focused && index === code.length
    cells.push(
      <span key={index} {...stylex.props(styles.cell, active && styles.cellActive, status === "error" && styles.cellError, status === "success" && styles.cellSuccess, styles.order(String(index)))}>
        {char ? <span key={char} {...stylex.props(styles.char, status === "success" && styles.charSuccess)}>{char}</span> : active ? <span {...stylex.props(styles.caret, !onScreen && styles.paused)} /> : null}
      </span>,
    )
  }

  const sx = stylex.props(styles.root, styles.fit(`${fullWidth}px`), xstyle)
  return (
    <div {...props} ref={root} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-status={status} data-disabled={disabled || undefined}>
      <div {...stylex.props(styles.row)}>
        <input
          {...stylex.props(styles.native, disabled && styles.nativeDisabled)}
          type="text"
          name={name}
          value={code}
          autoComplete="one-time-code"
          inputMode={mode === "numeric" ? "numeric" : "text"}
          pattern={mode === "numeric" ? "[0-9]*" : "[A-Za-z0-9]*"}
          autoCapitalize={mode === "numeric" ? "off" : "characters"}
          autoCorrect="off"
          spellCheck={false}
          maxLength={size}
          autoFocus={autoFocus}
          disabled={disabled}
          aria-label={label}
          aria-invalid={status === "error" || undefined}
          onChange={event => update(event.target.value)}
          onPaste={event => {
            event.preventDefault()
            const element = event.currentTarget
            const start = element.selectionStart ?? code.length
            const end = element.selectionEnd ?? code.length
            update(code.slice(0, start) + event.clipboardData.getData("text") + code.slice(end))
          }}
          onFocus={event => { setFocused(true); caretToEnd(event.currentTarget) }}
          onBlur={() => setFocused(false)}
          onSelect={event => caretToEnd(event.currentTarget)}
        />
        <div {...stylex.props(styles.cells, disabled && styles.cellsDisabled, status === "error" && styles.cellsShake)} aria-hidden="true">{cells}</div>
      </div>
      <span role="status" {...stylex.props(styles.sr)}>{message}</span>
    </div>
  )
}
