import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, ease, font, media, space, text, weight } from "./tokens.stylex"

export type GaugeTone = "neutral" | "success" | "warning" | "danger"
export type GaugeSize = "sm" | "default" | "lg"
export type GaugeProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  label: string
  value: number
  min?: number
  max?: number
  format?: (value: number) => string
  tone?: GaugeTone
  size?: GaugeSize
  hideRange?: boolean
  /** Where the gauge sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Gauge has. Everything else comes from the tokens. */
const local = {
  /** Arc thickness in viewBox units: smaller dials draw a slightly heavier line so it reads at their size. */
  strokeSm: "8",
  strokeMd: "7",
  strokeLg: "6",
  leading: 1.2,
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    position: "relative",
    display: "inline-grid",
    justifyItems: "center",
    maxInlineSize: "100%",
    fontFamily: "inherit",
  },
  rootSm: { inlineSize: `calc(${space[12]} * 2 + ${space[6]})` },
  rootMd: { inlineSize: `calc(${space[20]} * 2)` },
  rootLg: { inlineSize: `calc(${space[20]} * 3)` },

  dial: { display: "block", inlineSize: "100%", blockSize: "auto", overflow: "visible" },
  line: { fill: "none", strokeLinecap: "round" },
  lineSm: { strokeWidth: local.strokeSm },
  lineMd: { strokeWidth: local.strokeMd },
  lineLg: { strokeWidth: local.strokeLg },
  track: { stroke: color.fillSecondary },
  arc: {
    stroke: color.actionPrimary,
    transitionProperty: { default: "stroke-dasharray, stroke", [media.reducedMotion]: "none" },
    transitionDuration: `${duration.slow}, ${duration.base}`,
    transitionTimingFunction: ease.out,
  },
  arcSuccess: { stroke: color.success },
  arcWarning: { stroke: color.warning },
  arcDanger: { stroke: color.danger },

  readout: {
    position: "absolute",
    insetInline: 0,
    insetBlockEnd: space[5],
    display: "grid",
    justifyItems: "center",
    gap: space["0_5"],
    pointerEvents: "none",
  },
  readoutLow: { insetBlockEnd: 0 },
  value: {
    color: color.contentPrimary,
    fontFamily: font.mono,
    fontWeight: weight.medium,
    fontVariantNumeric: "tabular-nums",
    lineHeight: 1,
  },
  valueSm: { fontSize: text.lg },
  valueMd: { fontSize: text["2xl"] },
  valueLg: { fontSize: text["4xl"] },
  label: { color: color.contentSecondary, fontSize: text.xs, lineHeight: local.leading, textAlign: "center" },
  range: {
    display: "flex",
    justifyContent: "space-between",
    inlineSize: "100%",
    boxSizing: "border-box",
    paddingInline: space[1],
    marginBlockStart: space[1],
    color: color.chartAxisText,
    fontFamily: font.mono,
    fontSize: text["2xs"],
    fontVariantNumeric: "tabular-nums",
    lineHeight: local.leading,
  },
})

const sizes = {
  sm: { root: styles.rootSm, line: styles.lineSm, value: styles.valueSm },
  default: { root: styles.rootMd, line: styles.lineMd, value: styles.valueMd },
  lg: { root: styles.rootLg, line: styles.lineLg, value: styles.valueLg },
} as const
const tones = { neutral: null, success: styles.arcSuccess, warning: styles.arcWarning, danger: styles.arcDanger } as const

const round = (value: number) => Math.round(value * 100) / 100

/** A half-arc meter for one reading against its range, with the value, a label and the range ends. */
export function Gauge({ label, value, min = 0, max = 100, format, tone = "neutral", size = "default", hideRange, className, xstyle, ...props }: GaugeProps) {
  const low = Number.isFinite(min) ? min : 0
  const high = Number.isFinite(max) && max > low ? max : low + 100
  const current = Number.isFinite(value) ? Math.min(Math.max(value, low), high) : low
  const share = (current - low) / (high - low) * 100
  const show = format ?? ((reading: number) => low === 0 && high === 100 ? `${Math.round(reading)}%` : String(round(reading)))
  const step = sizes[size] ?? sizes.default
  const sx = stylex.props(styles.root, step.root, xstyle)

  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      role="meter"
      aria-label={label}
      aria-valuemin={low}
      aria-valuemax={high}
      aria-valuenow={current}
      aria-valuetext={show(current)}
    >
      <svg {...stylex.props(styles.dial)} viewBox="0 0 100 54" aria-hidden="true">
        <path {...stylex.props(styles.line, step.line, styles.track)} d="M 6 50 A 44 44 0 0 1 94 50" />
        <path {...stylex.props(styles.line, step.line, styles.arc, tones[tone])} d="M 6 50 A 44 44 0 0 1 94 50" pathLength={100} strokeDasharray={`${round(share)} 100`} opacity={share > 0 ? 1 : 0} />
      </svg>
      <div {...stylex.props(styles.readout, hideRange && styles.readoutLow)} aria-hidden="true">
        <span {...stylex.props(styles.value, step.value)}>{show(current)}</span>
        <span {...stylex.props(styles.label)}>{label}</span>
      </div>
      {!hideRange && <div {...stylex.props(styles.range)} aria-hidden="true"><span>{show(low)}</span><span>{show(high)}</span></div>}
    </div>
  )
}
