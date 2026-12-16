"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type RingMeterProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "style"> & {
  value: number
  min?: number
  max?: number
  /** Number of ticks round the ring. */
  segments?: number
  /** Outer diameter in px. */
  size?: number
  /** Tick length in px. */
  thickness?: number
  /** Small caps line under the number. */
  label?: string
  /** Formats the centre number. */
  format?: (value: number) => string
  /** Replaces the centre content. */
  children?: React.ReactNode
  /** Where the meter sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const STEP_MS = 16

/** Values only Ring Meter has. It is not yet a system component: its colours and type still read the shadcn
 *  theme names with fallbacks, written in place below because the StyleX lint only accepts literals there. */
const local = {
  /** An unlit tick. */
  dim: 0.14,
  /** Ticks switch in one step each, so a change ticks round instead of fading. */
  instant: "0s",
  centreGap: ".25em",
  valueTracking: "-.02em",
  labelSize: "12px",
  labelTracking: ".08em",
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    maxWidth: "100%",
    color: "var(--foreground, currentColor)",
  },
  box: (size: number) => ({ width: size, height: size }),
  svg: { display: "block", width: "100%", height: "100%", overflow: "visible" },
  tick: {
    fill: "var(--foreground, currentColor)",
    opacity: local.dim,
    transitionProperty: { default: "fill, opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.instant,
    transitionTimingFunction: "steps(1, end)",
  },
  on: { opacity: 1 },
  lead: { opacity: 1, fill: "var(--brand, #33f282)" },
  delay: (delay: string) => ({ transitionDelay: delay }),
  centre: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: local.centreGap,
    textAlign: "center",
    pointerEvents: "none",
  },
  value: {
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: local.valueTracking,
  },
  valueSize: (size: number) => ({ fontSize: size }),
  label: {
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontSize: local.labelSize,
    lineHeight: 1,
    letterSpacing: local.labelTracking,
    textTransform: "uppercase",
    color: "var(--muted-foreground, #6b6b6b)",
  },
})

const round2 = (n: number) => Math.round(n * 100) / 100

function countOn(value: number, min: number, max: number, segments: number) {
  const span = max - min
  if (!(span > 0)) return 0
  const t = Math.min(1, Math.max(0, (value - min) / span))
  return Math.round(t * segments)
}

/** A ring of square ticks. Each change ticks round one segment at a time. */
export function RingMeter({
  value,
  min = 0,
  max = 100,
  segments = 40,
  size = 140,
  thickness = 12,
  label,
  format,
  children,
  className,
  xstyle,
  ...props
}: RingMeterProps) {
  const count = Math.max(1, Math.floor(segments))
  const safeValue = Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min
  const on = countOn(safeValue, min, max, count)

  // Remember where the fill was so the change starts ticking from there.
  const [prev, setPrev] = React.useState({ on, from: on })
  if (prev.on !== on) setPrev({ on, from: prev.on })
  const from = prev.on !== on ? prev.on : prev.from

  const c = size / 2
  const tick = Math.min(thickness, c)
  const inner = c - tick
  const width = round2(Math.max(1, Math.min(tick, ((2 * Math.PI * Math.max(inner, 1)) / count) * 0.55)))
  const x = round2(c - width / 2)

  const text = format
    ? format(safeValue)
    : min === 0 && max === 100
      ? `${Math.round(safeValue)}%`
      : String(Math.round(safeValue))

  const ticks = []
  for (let i = 0; i < count; i++) {
    const state = i < on - 1 ? "on" : i === on - 1 ? "lead" : "off"
    const order = on >= from ? i - from : from - 1 - i
    const delay = Math.max(0, order) * STEP_MS
    ticks.push(
      <rect
        key={i}
        {...stylex.props(styles.tick, state === "on" && styles.on, state === "lead" && styles.lead, styles.delay(`${delay}ms`))}
        x={x}
        y={0}
        width={width}
        height={round2(tick)}
        transform={`rotate(${round2((i / count) * 360)} ${round2(c)} ${round2(c)})`}
      />,
    )
  }

  const sx = stylex.props(styles.root, styles.box(size), xstyle)
  return (
    <div
      {...props}
      role="meter"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={safeValue}
      aria-valuetext={text}
      aria-label={props["aria-label"] ?? label ?? "Meter"}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
    >
      <svg {...stylex.props(styles.svg)} viewBox={`0 0 ${round2(size)} ${round2(size)}`} aria-hidden="true">
        {ticks}
      </svg>
      <div {...stylex.props(styles.centre)} aria-hidden="true">
        {children ?? (
          <>
            <span {...stylex.props(styles.value, styles.valueSize(round2(Math.max(12, inner * 0.5))))}>{text}</span>
            {label && <span {...stylex.props(styles.label)}>{label}</span>}
          </>
        )}
      </div>
    </div>
  )
}
