"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { chart, color, duration, ease, focus, font, media, radius, space, text, weight } from "./tokens.stylex"

export type DonutChartDatum = { label: string; value: number }
export type DonutChartProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  label: string
  data: DonutChartDatum[]
  centerLabel?: string
  diameter?: number
  /** Ring thickness at rest, in pixels. */
  thickness?: number
  /** Thickness of the hovered or focused segment, in pixels. Keep it at or under 20. */
  activeThickness?: number
  formatValue?: (value: number) => string
  hideLegend?: boolean
  /** Where the chart sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only DonutChart has. Everything else comes from the tokens. */
const local = {
  /** The sweep that reveals the ring is wider than any segment, so a thickened one is never cut. */
  band: "1.25rem",
  /** Room the centre readout keeps from the ring. */
  inset: "3.25rem",
  legendMin: "11rem",
  /** Segments other than the current one fade to this. */
  dim: 0.4,
  leading: 1.3,
  valueLeading: 1.1,
}

const sweep = stylex.keyframes({
  from: { strokeDasharray: "0px var(--wlkr-donut-chart-circ)" },
  to: { strokeDasharray: "var(--wlkr-donut-chart-circ) var(--wlkr-donut-chart-circ)" },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    rowGap: space[4],
    columnGap: space[6],
    inlineSize: "100%",
    minInlineSize: 0,
    color: color.contentPrimary,
    fontFamily: "inherit",
  },
  figure: {
    position: "relative",
    flex: "none",
    borderRadius: radius.full,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  size: (diameter: string) => ({ inlineSize: diameter, blockSize: diameter }),
  svg: { display: "block", inlineSize: "100%", blockSize: "100%", overflow: "visible" },
  /** The keyframes read the circumference, so it travels as a custom property. */
  circumference: (length: string) => ({ "--wlkr-donut-chart-circ": length }),
  mask: { maskType: "alpha" },
  /** One sweep reveals every segment in order, so the ring is drawn once and never re-animates on hover. */
  sweep: {
    fill: "none",
    stroke: color.contentPrimary,
    strokeWidth: local.band,
    animationName: { default: sweep, [media.reducedMotion]: "none" },
    animationDuration: duration.slower,
    animationTimingFunction: ease.out,
    animationFillMode: "backwards",
  },
  track: { fill: "none", stroke: color.fillSecondary },
  segment: {
    fill: "none",
    pointerEvents: "stroke",
    transitionProperty: { default: "stroke-width, opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  /** Each segment stops a ring width short of the next, leaving a gap between them. */
  dash: (length: string) => ({ strokeDasharray: `max(0px, calc(${length} - ${chart.ringWidth})) var(--wlkr-donut-chart-circ)` }),
  solo: { strokeDasharray: "none" },
  thickness: (width: string) => ({ strokeWidth: width }),
  dim: { opacity: local.dim },
  stroke1: { stroke: color.chart1 },
  stroke2: { stroke: color.chart2 },
  stroke3: { stroke: color.chart3 },
  stroke4: { stroke: color.chart4 },
  stroke5: { stroke: color.chart5 },
  stroke6: { stroke: color.chart6 },
  stroke7: { stroke: color.chart7 },
  stroke8: { stroke: color.chart8 },
  center: {
    position: "absolute",
    inset: 0,
    display: "grid",
    placeContent: "center",
    justifyItems: "center",
    gap: space["0_5"],
    marginInline: "auto",
    maxInlineSize: `calc(100% - ${local.inset})`,
    textAlign: "center",
    pointerEvents: "none",
  },
  value: {
    maxInlineSize: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: font.mono,
    fontSize: text.xl,
    fontVariantNumeric: "tabular-nums",
    fontWeight: weight.semibold,
    lineHeight: local.valueLeading,
  },
  caption: {
    maxInlineSize: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: color.contentSecondary,
    fontSize: text.xs,
    lineHeight: local.leading,
  },
  legend: {
    flex: `1 1 ${local.legendMin}`,
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr) auto auto",
    columnGap: space[2],
    rowGap: space["0_5"],
    minInlineSize: 0,
    margin: 0,
    padding: 0,
    listStyle: "none",
    fontSize: text.sm,
    lineHeight: local.leading,
  },
  item: {
    display: "grid",
    gridColumn: "1 / -1",
    gridTemplateColumns: "subgrid",
    alignItems: "center",
    paddingBlock: space[1],
    paddingInline: space[2],
    borderRadius: radius.sm,
    transitionProperty: { default: "background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  itemActive: { backgroundColor: color.fillSubtle },
  swatch: {
    inlineSize: space[2],
    blockSize: space[2],
    borderRadius: radius.xs,
  },
  swatch1: { backgroundColor: color.chart1 },
  swatch2: { backgroundColor: color.chart2 },
  swatch3: { backgroundColor: color.chart3 },
  swatch4: { backgroundColor: color.chart4 },
  swatch5: { backgroundColor: color.chart5 },
  swatch6: { backgroundColor: color.chart6 },
  swatch7: { backgroundColor: color.chart7 },
  swatch8: { backgroundColor: color.chart8 },
  name: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  amount: { fontFamily: font.mono, fontVariantNumeric: "tabular-nums", textAlign: "end", color: color.contentSecondary },
  percent: { fontFamily: font.mono, fontVariantNumeric: "tabular-nums", textAlign: "end", color: color.contentTertiary, fontSize: text.xs },
  sr: {
    position: "absolute",
    inlineSize: "1px",
    blockSize: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

const strokeTone = [styles.stroke1, styles.stroke2, styles.stroke3, styles.stroke4, styles.stroke5, styles.stroke6, styles.stroke7, styles.stroke8] as const
const swatchTone = [styles.swatch1, styles.swatch2, styles.swatch3, styles.swatch4, styles.swatch5, styles.swatch6, styles.swatch7, styles.swatch8] as const

const valueFormat = new Intl.NumberFormat("en-US")
const defaultValue = (value: number) => valueFormat.format(value)
const clean = (value: number) => Number.isFinite(value) && value > 0 ? value : 0

function percent(value: number, total: number) {
  if (!total || !value) return "0%"
  const share = value / total * 100
  return share < 1 ? "<1%" : Math.round(share) + "%"
}

/** Room kept between the ring's centre line and the edge of the drawing, so a thickened segment is never clipped. */
const RING_INSET = 10

export function DonutChart({ label, data, centerLabel = "Total", diameter = 160, thickness = 14, activeThickness = 18, formatValue = defaultValue, hideLegend, className, xstyle, ...props }: DonutChartProps) {
  const maskId = "wlkr-donut-chart-" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [active, setActive] = React.useState<number | null>(null)

  const center = diameter / 2
  const radius = Math.max(center - RING_INSET, 1)
  const circumference = 2 * Math.PI * radius
  const values = data.map(datum => clean(datum.value))
  const total = values.reduce((sum, value) => sum + value, 0)
  const filled = values.filter(value => value > 0).length
  const starts = values.map((_, i) => values.slice(0, i).reduce((sum, value) => sum + value, 0))
  const current = active !== null && active < data.length ? active : null
  const shown = current === null ? { label: centerLabel, value: total } : { label: data[current].label, value: values[current] }
  const announcement = current === null ? "" : data[current].label + ": " + formatValue(values[current]) + ", " + percent(values[current], total)

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const count = data.length
    if (!count) return
    let next: number | null = null
    if (event.key === "ArrowRight") next = ((current ?? -1) + 1) % count
    else if (event.key === "ArrowLeft") next = ((current ?? 0) - 1 + count) % count
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = count - 1
    else if (event.key === "Escape") { setActive(null); return }
    if (next === null) return
    event.preventDefault()
    setActive(next)
  }

  const sx = stylex.props(styles.root, xstyle)

  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div
        {...stylex.props(styles.figure, styles.size(diameter + "px"))}
        role="img"
        aria-label={label + ", " + centerLabel.toLowerCase() + " " + formatValue(total)}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => { if (data.length) setActive(value => value ?? 0) }}
        onBlur={() => setActive(null)}
      >
        <svg
          {...stylex.props(styles.svg, styles.circumference(circumference + "px"))}
          viewBox={"0 0 " + diameter + " " + diameter}
          aria-hidden="true"
          focusable="false"
          onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null) }}
        >
          <mask id={maskId} {...stylex.props(styles.mask)} maskUnits="userSpaceOnUse" x={0} y={0} width={diameter} height={diameter}>
            <circle {...stylex.props(styles.sweep)} cx={center} cy={center} r={radius} transform={"rotate(-90 " + center + " " + center + ")"} />
          </mask>
          {total === 0 && <circle {...stylex.props(styles.track, styles.thickness(thickness + "px"))} cx={center} cy={center} r={radius} />}
          <g mask={"url(#" + maskId + ")"}>
            {data.map((datum, i) => values[i] > 0 && (
              <circle
                key={i}
                {...stylex.props(
                  styles.segment,
                  strokeTone[i % 8],
                  filled === 1 ? styles.solo : styles.dash(values[i] / total * circumference + "px"),
                  styles.thickness((current === i ? activeThickness : thickness) + "px"),
                  current !== null && current !== i && styles.dim,
                )}
                cx={center}
                cy={center}
                r={radius}
                transform={"rotate(" + (starts[i] / total * 360 - 90) + " " + center + " " + center + ")"}
                onPointerEnter={() => setActive(i)}
              />
            ))}
          </g>
        </svg>
        <div {...stylex.props(styles.center)} aria-hidden="true">
          <span {...stylex.props(styles.value)}>{formatValue(shown.value)}</span>
          <span {...stylex.props(styles.caption)}>{shown.label}</span>
        </div>
      </div>
      {!hideLegend && data.length > 0 && (
        <ul {...stylex.props(styles.legend)} onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null) }}>
          {data.map((datum, i) => (
            <li key={i} {...stylex.props(styles.item, current === i && styles.itemActive)} onPointerEnter={() => setActive(i)}>
              <span {...stylex.props(styles.swatch, swatchTone[i % 8])} aria-hidden="true" />
              <span {...stylex.props(styles.name)}>{datum.label}</span>
              <span {...stylex.props(styles.amount)}>{formatValue(values[i])}</span>
              <span {...stylex.props(styles.percent)}>{percent(values[i], total)}</span>
            </li>
          ))}
        </ul>
      )}
      <span {...stylex.props(styles.sr)} aria-live="polite">{announcement}</span>
    </div>
  )
}
