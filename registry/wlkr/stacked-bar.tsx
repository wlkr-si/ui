import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { chart, color, duration, ease, font, media, radius, space, text } from "./tokens.stylex"

export type StackedBarSegment = { name: string; value: number }
export type StackedBarProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  label: string
  segments: StackedBarSegment[]
  /** The whole the segments are part of. Defaults to their sum; a larger total leaves the rest of the track empty. */
  total?: number
  format?: (value: number) => string
  hideLegend?: boolean
  /** Where the bar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Stacked Bar has. Everything else comes from the tokens. */
const local = {
  leading: 1.3,
  /** Room for a share up to 100%. */
  shareWidth: "4ch",
}

const wipe = stylex.keyframes({
  from: { clipPath: `inset(0 100% 0 0 round ${radius.full})` },
  to: { clipPath: `inset(0 0 0 0 round ${radius.full})` },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    gap: space[3],
    inlineSize: "100%",
    minInlineSize: 0,
    fontFamily: "inherit",
  },
  track: {
    display: "flex",
    gap: chart.ringWidth,
    blockSize: space[2],
    overflow: "hidden",
    borderRadius: radius.full,
    backgroundColor: color.fillSecondary,
    animationName: { default: wipe, [media.reducedMotion]: "none" },
    animationDuration: duration.slower,
    animationTimingFunction: ease.out,
    animationFillMode: "both",
  },
  part: { display: "block", minInlineSize: chart.ringWidth },
  rest: { display: "block" },
  grow: (grow: number) => ({ flexGrow: grow }),
  legend: { display: "grid", gap: space["1_5"], margin: 0, padding: 0, listStyle: "none" },
  row: {
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr) auto auto",
    alignItems: "center",
    gap: space[2],
    fontSize: text.md,
    lineHeight: local.leading,
  },
  swatch: { inlineSize: space[2], blockSize: space[2], borderRadius: radius.xs },
  name: { overflow: "hidden", color: color.contentPrimary, textOverflow: "ellipsis", whiteSpace: "nowrap" },
  figure: { fontFamily: font.mono, fontSize: text.xs, fontVariantNumeric: "tabular-nums" },
  value: { color: color.contentPrimary },
  share: { minInlineSize: local.shareWidth, color: color.contentSecondary, textAlign: "end" },
  ink1: { backgroundColor: color.chart1 },
  ink2: { backgroundColor: color.chart2 },
  ink3: { backgroundColor: color.chart3 },
  ink4: { backgroundColor: color.chart4 },
  ink5: { backgroundColor: color.chart5 },
  ink6: { backgroundColor: color.chart6 },
  ink7: { backgroundColor: color.chart7 },
  ink8: { backgroundColor: color.chart8 },
})

/** The chart palette, in order. Past eight parts the colours repeat. */
const inks = [styles.ink1, styles.ink2, styles.ink3, styles.ink4, styles.ink5, styles.ink6, styles.ink7, styles.ink8] as const

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function StackedBar({ label, segments, total, format = value => value.toLocaleString("en-US"), hideLegend, className, xstyle, ...props }: StackedBarProps) {
  const parts = segments.map((segment, index) => ({ ...segment, value: Number.isFinite(segment.value) ? Math.max(segment.value, 0) : 0, series: index % inks.length }))
  const sum = parts.reduce((running, part) => running + part.value, 0)
  const whole = typeof total === "number" && Number.isFinite(total) && total > sum ? total : sum
  const share = (value: number) => whole > 0 ? `${Math.round(value / whole * 100)}%` : "0%"

  return <div {...props} {...withClass(stylex.props(styles.root, xstyle), className)}>
    <div {...stylex.props(styles.track)} role="img" aria-label={`${label}: ${parts.map(part => `${part.name} ${share(part.value)}`).join(", ")}`}>
      {parts.filter(part => part.value > 0).map(part => <span key={part.name} {...stylex.props(styles.part, inks[part.series], styles.grow(part.value))} />)}
      {whole > sum && <span {...stylex.props(styles.rest, styles.grow(whole - sum))} />}
    </div>
    {!hideLegend && <ul {...stylex.props(styles.legend)}>
      {parts.map(part => <li key={part.name} {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.swatch, inks[part.series])} aria-hidden="true" />
        <span {...stylex.props(styles.name)}>{part.name}</span>
        <span {...stylex.props(styles.figure, styles.value)}>{format(part.value)}</span>
        <span {...stylex.props(styles.figure, styles.share)}>{share(part.value)}</span>
      </li>)}
    </ul>}
  </div>
}
