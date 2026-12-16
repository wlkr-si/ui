"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, focus, media } from "./tokens.stylex"

export type DialProps = Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange" | "children" | "style"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Knob size in px. */
  size?: number
  /** Visible label under the knob; also its accessible name. */
  label?: string
  /** Formats the centre readout and aria-valuetext. */
  format?: (n: number) => string
  disabled?: boolean
  /** Where the dial sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const TICKS = 32
const SWEEP = 270

/** Values only Dial has. Everything else comes from the tokens. */
const local = {
  gap: ".5rem",
  dim: 0.45,
  /** Ticks change colour in two hard steps, like a segment display. */
  steps: "steps(2, end)",
  tickLine: 2,
  currentLine: 3,
  tickFade: 0.55,
  hubFade: 0.6,
  readoutTracking: "-.02em",
  labelSize: ".75rem",
  labelTracking: ".08em",
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    flexDirection: "column",
    alignItems: "center",
    gap: local.gap,
    color: color.contentPrimary,
    userSelect: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- Safari still reads the prefixed name
    WebkitUserSelect: "none",
  },
  knob: {
    position: "relative",
    flex: "none",
    touchAction: "none",
    cursor: "ns-resize",
    borderRadius: 0,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineColor: { default: null, ":focus-visible": color.brand },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  knobSize: (size: string) => ({ width: size, height: size }),
  knobDisabled: { cursor: "not-allowed", opacity: local.dim },
  knobDragging: { cursor: "grabbing" },
  svg: { display: "block", width: "100%", height: "100%", overflow: "visible" },
  tick: {
    stroke: color.borderDefault,
    strokeWidth: local.tickLine,
    strokeLinecap: "butt",
    opacity: local.tickFade,
    transitionProperty: { default: "stroke, opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.instant,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a timing function from local
    transitionTimingFunction: local.steps,
  },
  tickOn: { stroke: color.contentPrimary, opacity: 1 },
  tickCurrent: { stroke: color.brand, strokeWidth: local.currentLine, opacity: 1 },
  hub: { fill: "none", stroke: color.borderDefault, strokeWidth: 1, opacity: local.hubFade },
  readout: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // The app's own mono stack, which the dial has always used, rather than the WLKR one.
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontVariantNumeric: "tabular-nums",
    lineHeight: 1,
    letterSpacing: local.readoutTracking,
    pointerEvents: "none",
  },
  /** The readout grows with the knob: a fifth of its size, never under 12px. */
  readoutSize: (fontSize: string) => ({ fontSize }),
  label: {
    fontSize: local.labelSize,
    lineHeight: 1,
    color: color.contentSecondary,
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    textTransform: "uppercase",
    letterSpacing: local.labelTracking,
  },
})

const r2 = (n: number) => Math.round(n * 100) / 100

function decimalsOf(step: number) {
  const s = String(step)
  const i = s.indexOf(".")
  return i === -1 ? 0 : s.length - i - 1
}

/** A rotary knob of square ticks. Drag up or around it; the arrow keys step. */
export function Dial({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  size = 120,
  label,
  format,
  disabled = false,
  className,
  xstyle,
  "aria-label": ariaLabel,
  ...props
}: DialProps) {
  const labelId = React.useId()
  const lo = Math.min(min, max)
  const hi = Math.max(min, max)
  const safeStep = step > 0 ? step : 1
  const [inner, setInner] = React.useState(() => defaultValue ?? lo)
  const raw = value ?? inner
  const current = Math.min(hi, Math.max(lo, raw))
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef<{ id: number; acc: number; y: number; angle: number } | null>(null)

  const snap = React.useCallback((n: number) => {
    const clamped = Math.min(hi, Math.max(lo, n))
    const snapped = Math.round((clamped - lo) / safeStep) * safeStep + lo
    return Math.min(hi, Number(snapped.toFixed(decimalsOf(safeStep))))
  }, [lo, hi, safeStep])

  const commit = React.useCallback((n: number) => {
    const next = snap(n)
    if (next === current) return
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }, [snap, current, value, onValueChange])

  const range = hi - lo || 1
  const frac = (current - lo) / range
  const active = Math.round(frac * (TICKS - 1))
  const c = size / 2
  const outer = c - 2
  const len = Math.max(6, size * 0.08)
  const text = format ? format(current) : String(current)

  const ticks = Array.from({ length: TICKS }, (_, i) => {
    const deg = -SWEEP / 2 + (i * SWEEP) / (TICKS - 1)
    const rad = (deg * Math.PI) / 180
    const isCurrent = i === active
    const r1 = outer - (isCurrent ? len * 1.7 : len)
    const sin = Math.sin(rad)
    const cos = Math.cos(rad)
    return {
      i,
      on: i <= active,
      isCurrent,
      x1: r2(c + sin * r1), y1: r2(c - cos * r1),
      x2: r2(c + sin * outer), y2: r2(c - cos * outer),
    }
  })

  function pointerAngle(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const dx = e.clientX - (box.left + box.width / 2)
    const dy = e.clientY - (box.top + box.height / 2)
    return { angle: (Math.atan2(dx, -dy) * 180) / Math.PI, dist: Math.hypot(dx, dy), radius: box.width / 2 }
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || e.button !== 0) return
    e.preventDefault()
    e.currentTarget.focus()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, acc: current, y: e.clientY, angle: pointerAngle(e).angle }
    setDragging(true)
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const { angle, dist, radius } = pointerAngle(e)
    let delta: number
    if (dist > radius * 0.45) {
      let da = angle - d.angle
      if (da > 180) da -= 360
      if (da < -180) da += 360
      delta = (da / SWEEP) * range
    } else {
      delta = ((d.y - e.clientY) / (size * 1.6)) * range
    }
    d.y = e.clientY
    d.angle = angle
    d.acc = Math.min(hi, Math.max(lo, d.acc + delta))
    commit(d.acc)
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== e.pointerId) return
    drag.current = null
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled) return
    const big = Math.max(safeStep, Number((safeStep * 10).toFixed(decimalsOf(safeStep))))
    const by = e.shiftKey ? big : safeStep
    let next: number | null = null
    switch (e.key) {
      case "ArrowUp": case "ArrowRight": next = current + by; break
      case "ArrowDown": case "ArrowLeft": next = current - by; break
      case "PageUp": next = current + big; break
      case "PageDown": next = current - big; break
      case "Home": next = lo; break
      case "End": next = hi; break
    }
    if (next === null) return
    e.preventDefault()
    commit(next)
  }

  const sx = stylex.props(styles.root, xstyle)
  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-disabled={disabled || undefined}
      data-dragging={dragging || undefined}
    >
      <div
        {...stylex.props(styles.knob, styles.knobSize(`${size}px`), disabled && styles.knobDisabled, dragging && styles.knobDragging)}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel}
        aria-labelledby={label && !ariaLabel ? labelId : undefined}
        aria-valuemin={lo}
        aria-valuemax={hi}
        aria-valuenow={current}
        aria-valuetext={text}
        aria-disabled={disabled || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <svg {...stylex.props(styles.svg)} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
          <rect {...stylex.props(styles.hub)} x={r2(c - size * 0.28)} y={r2(c - size * 0.28)} width={r2(size * 0.56)} height={r2(size * 0.56)} />
          {ticks.map(t => (
            <line
              key={t.i}
              {...stylex.props(styles.tick, t.on && styles.tickOn, t.isCurrent && styles.tickCurrent)}
              x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
              data-on={t.on || undefined}
              data-current={t.isCurrent || undefined}
            />
          ))}
        </svg>
        <span {...stylex.props(styles.readout, styles.readoutSize(`${r2(Math.max(12, size * 0.2))}px`))} aria-hidden="true">{text}</span>
      </div>
      {label && <span id={labelId} {...stylex.props(styles.label)}>{label}</span>}
    </div>
  )
}
