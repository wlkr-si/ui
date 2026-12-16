"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, disabled as faded, media, space, text, weight } from "./tokens.stylex"

/** Values only ScrubInput has. Everything else comes from the tokens. */
const local = {
  /** Rows and the drag handle are a full touch target tall. */
  target: "44px",
  width: "10rem",
  /** The ruler is wider than any field, so its ends never show; the half-width offset centres it. */
  rulerWidth: "1200px",
  rulerOffset: "-600px",
  /** Minor ticks every 6px, a major tick every 30px. */
  tickSize: "6px 3px, 30px 6px",
  glide: "160ms",
  glideEase: "cubic-bezier(.2, .7, .2, 1)",
}

const styles = stylex.create({
  root: {
    display: "inline-grid",
    gridTemplateColumns: "auto minmax(0, 1fr)",
    gridTemplateRows: `${local.target} ${space[2]}`,
    columnGap: space[3],
    width: local.width,
    maxWidth: "100%",
    color: color.contentPrimary,
    fontSize: text.sm,
    lineHeight: 1,
    verticalAlign: "middle",
  },
  disabled: { opacity: faded.opacity },

  label: {
    display: "flex",
    alignItems: "center",
    minWidth: local.target,
    height: local.target,
    color: color.contentSecondary,
    whiteSpace: "nowrap",
    cursor: "ew-resize",
    userSelect: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- iOS only; stops the long-press callout on the drag handle
    WebkitTouchCallout: "none",
    touchAction: "pan-y",
  },
  labelScrubbing: { color: color.contentPrimary },
  labelDisabled: { cursor: "not-allowed" },

  field: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: space["0_5"],
    minWidth: 0,
    // A short underline marks the field while it has focus.
    "::after": {
      content: { default: null, ":focus-within": "''" },
      position: "absolute",
      left: 0,
      bottom: space[1],
      width: space[4],
      height: "2px",
      backgroundColor: color.contentPrimary,
    },
  },
  sizer: { display: "inline-grid", minWidth: "1ch", maxWidth: "100%" },
  /** The hidden mirror and the input share one grid cell, so the input is as wide as its text. */
  text: {
    gridArea: "1 / 1",
    font: "inherit",
    fontSize: text.lg,
    fontWeight: weight.medium,
    letterSpacing: 0,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: "\"tnum\"",
    whiteSpace: "pre",
  },
  mirror: { visibility: "hidden", overflow: "hidden" },
  control: {
    width: "100%",
    minWidth: 0,
    height: local.target,
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: 0,
    outline: "0",
    backgroundColor: "transparent",
    color: "inherit",
    caretColor: color.contentPrimary,
    // eslint-disable-next-line @stylexjs/valid-styles -- newer than the rule's property list; browsers without it ignore it
    caretShape: "block",
  },
  unit: { flex: "none", color: color.contentSecondary },

  ruler: {
    gridColumn: "1 / -1",
    position: "relative",
    overflow: "hidden",
    color: color.borderDefault,
    // The centre mark the value sits on.
    "::after": {
      content: "''",
      position: "absolute",
      left: "calc(50% - 1px)",
      bottom: 0,
      width: "2px",
      height: space[2],
      backgroundColor: color.brand,
    },
  },
  rulerScrubbing: { color: color.contentSecondary },
  ticks: {
    position: "absolute",
    top: 0,
    left: "50%",
    width: local.rulerWidth,
    height: space[2],
    marginLeft: local.rulerOffset,
    backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to right, ${color.contentSecondary} 1px, transparent 1px)`,
    // eslint-disable-next-line @stylexjs/valid-styles -- one size per background layer, read from local
    backgroundSize: local.tickSize,
    backgroundRepeat: "repeat-x",
    transitionProperty: { default: "background-position", [media.reducedMotion]: "none" },
    transitionDuration: local.glide,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    transitionTimingFunction: local.glideEase,
  },
  /** The ruler glides with the value: one minor tick per step. */
  ticksAt: (x: string) => ({ backgroundPosition: `${x} 100%, ${x} 100%` }),
})

const THRESHOLD = 3
const TICK = 6

const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value)
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const decimalsOf = (value: number) => {
  const text = String(value)
  const exponent = text.match(/e-(\d+)$/)
  return exponent ? Number(exponent[1]) : (text.split(".")[1] ?? "").length
}

export type ScrubInputProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "style"> & {
  /** Visible label. It is also the drag handle. */
  label: string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Decimals shown and kept. Defaults to the decimals in `step`, 0–6. */
  precision?: number
  /** Suffix such as "px" or "%". Not part of the editable text. */
  unit?: string
  /** Pixels of drag per step, 1–40. */
  sensitivity?: number
  disabled?: boolean
  /** Where the field sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** A number field you can drag. Scrub the label, type, or use the arrow keys; a tick ruler glides with the value. */
export function ScrubInput({ label, value, defaultValue = 0, onValueChange, min, max, step = 1, precision, unit, sensitivity = 6, disabled = false, className, xstyle, ...props }: ScrubInputProps) {
  const safeStep = finite(step) && step > 0 ? step : 1
  const digits = clamp(Math.round(finite(precision) ? precision : decimalsOf(safeStep)), 0, 6)
  const factor = 10 ** digits
  const stepQ = Math.max(1, Math.round(safeStep * factor))
  const fineQ = Math.max(1, Math.round(stepQ / 10))
  const lowQ = finite(min) ? Math.round(min * factor) : -Infinity
  const highQ = finite(max) ? Math.round(max * factor) : Infinity
  const [minQ, maxQ] = lowQ <= highQ ? [lowQ, highQ] : [highQ, lowQ]
  const pixelsPerStep = finite(sensitivity) ? clamp(sensitivity, 1, 40) : 6
  const fit = (quanta: number) => clamp(quanta, minQ, maxQ)

  const [inner, setInner] = React.useState(() => finite(defaultValue) ? defaultValue : 0)
  const [draft, setDraft] = React.useState<string | null>(null)
  const [scrubbing, setScrubbing] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const scrub = React.useRef<{ id: number; x: number; active: boolean; quanta: number; last: number } | null>(null)
  const labelId = React.useId()

  const controlled = value !== undefined
  const current = controlled ? (finite(value) ? value : 0) : inner
  const quanta = fit(Math.round(current * factor))
  const text = (quanta / factor).toFixed(digits)
  const toNumber = (next: number) => Number((next / factor).toFixed(digits))

  function commit(next: number) {
    const number = toNumber(fit(next))
    if (!controlled) setInner(number)
    onValueChange?.(number)
  }

  function parse(raw: string) {
    let cleaned = raw.trim().replace(/\s/g, "").replace(",", ".").replace("−", "-")
    if (unit && cleaned.endsWith(unit)) cleaned = cleaned.slice(0, -unit.length)
    const number = cleaned === "" ? NaN : Number(cleaned)
    return Number.isFinite(number) ? fit(Math.round(number * factor)) : null
  }

  function commitDraft() {
    if (draft === null) return
    const parsed = parse(draft)
    setDraft(null)
    if (parsed !== null && parsed !== quanta) commit(parsed)
  }

  function endScrub(event: React.PointerEvent<HTMLSpanElement>, focus: boolean) {
    const state = scrub.current
    if (!state || state.id !== event.pointerId) return
    scrub.current = null
    setScrubbing(false)
    if (focus && !state.active) { input.current?.focus(); input.current?.select() }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") { event.preventDefault(); commitDraft(); return }
    if (event.key === "Escape") { if (draft !== null) { event.preventDefault(); setDraft(null) } return }
    const base = (draft !== null ? parse(draft) : null) ?? quanta
    const nudge = event.altKey ? fineQ : stepQ * (event.shiftKey ? 10 : 1)
    const targets: Record<string, number> = { ArrowUp: base + nudge, ArrowDown: base - nudge, PageUp: base + stepQ * 10, PageDown: base - stepQ * 10 }
    if (Number.isFinite(minQ)) targets.Home = minQ
    if (Number.isFinite(maxQ)) targets.End = maxQ
    if (!(event.key in targets)) return
    event.preventDefault()
    setDraft(null)
    commit(targets[event.key])
  }

  const shown = draft ?? text
  const sx = stylex.props(styles.root, disabled && styles.disabled, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <span
        id={labelId}
        {...stylex.props(styles.label, scrubbing && styles.labelScrubbing, disabled && styles.labelDisabled)}
        onPointerDown={event => {
          if (disabled || event.button !== 0 || !event.isPrimary) return
          if (event.pointerType === "mouse") event.preventDefault()
          try { event.currentTarget.setPointerCapture(event.pointerId) } catch {}
          scrub.current = { id: event.pointerId, x: event.clientX, active: false, quanta, last: quanta }
        }}
        onPointerMove={event => {
          const state = scrub.current
          if (!state || state.id !== event.pointerId) return
          const dx = event.clientX - state.x
          if (!state.active) {
            if (Math.abs(dx) < THRESHOLD) return
            state.active = true
            setScrubbing(true)
            setDraft(null)
          }
          state.x = event.clientX
          const grain = event.altKey ? fineQ : stepQ
          state.quanta = fit(state.quanta + (dx / pixelsPerStep) * (event.altKey ? fineQ : stepQ * (event.shiftKey ? 10 : 1)))
          const next = fit(Math.round(state.quanta / grain) * grain)
          if (next !== state.last) { state.last = next; commit(next) }
        }}
        onPointerUp={event => endScrub(event, true)}
        onPointerCancel={event => endScrub(event, false)}
        onLostPointerCapture={event => endScrub(event, false)}
      >
        {label}
      </span>
      <span {...stylex.props(styles.field)}>
        <span {...stylex.props(styles.sizer)}>
          <span {...stylex.props(styles.text, styles.mirror)} aria-hidden="true">{shown || "0"}</span>
          <input
            ref={input}
            type="text"
            inputMode="decimal"
            size={1}
            role="spinbutton"
            {...stylex.props(styles.text, styles.control)}
            autoComplete="off"
            spellCheck={false}
            disabled={disabled}
            value={shown}
            aria-labelledby={labelId}
            aria-valuenow={toNumber(quanta)}
            aria-valuemin={Number.isFinite(minQ) ? toNumber(minQ) : undefined}
            aria-valuemax={Number.isFinite(maxQ) ? toNumber(maxQ) : undefined}
            aria-valuetext={`${text}${unit ?? ""}`}
            onChange={event => setDraft(event.target.value)}
            onBlur={commitDraft}
            onKeyDown={onKeyDown}
          />
        </span>
        {unit ? <span {...stylex.props(styles.unit)} aria-hidden="true">{unit}</span> : null}
      </span>
      <span {...stylex.props(styles.ruler, scrubbing && styles.rulerScrubbing)} aria-hidden="true"><span {...stylex.props(styles.ticks, styles.ticksAt(`${(quanta / stepQ) * TICK}px`))} /></span>
    </div>
  )
}
