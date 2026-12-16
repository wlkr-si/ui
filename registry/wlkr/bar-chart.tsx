"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { chart, color, duration, ease, focus, font, media, radius, shadow, space, text, weight, z } from "./tokens.stylex"

export type BarChartDatum = { label: string; value: number }
export type BarChartSeries = { name: string; values: number[] }
type BarChartBase = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  label: string
  height?: number
  formatValue?: (value: number) => string
  formatTick?: (value: number) => string
  hideLegend?: boolean
  /** Where the chart sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type BarChartProps = BarChartBase & (
  | { data: BarChartDatum[]; series?: undefined; labels?: undefined }
  | { series: BarChartSeries[]; labels: string[]; data?: undefined }
)

/** Effects only BarChart has. Everything else comes from the tokens. */
const local = {
  /** Bars outside the hovered group fade to this. */
  dim: 0.4,
  /** Each group starts growing this long after the one before it. */
  stagger: `calc(${duration.fast} / 6)`,
  leading: 1.3,
}

const grow = stylex.keyframes({
  from: { transform: "scaleY(0)" },
  to: { transform: "scaleY(1)" },
})
const tipIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    gap: space[3],
    inlineSize: "100%",
    minInlineSize: 0,
    color: color.contentPrimary,
    fontFamily: "inherit",
  },
  plot: {
    position: "relative",
    minInlineSize: 0,
    borderRadius: radius.sm,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  svg: { display: "block", inlineSize: "100%", overflow: "visible", direction: "ltr" },
  grid: { stroke: color.chartGrid, strokeWidth: chart.ruleWidth, shapeRendering: "crispEdges" },
  axis: { stroke: color.chartAxis, strokeWidth: chart.ruleWidth, shapeRendering: "crispEdges" },
  tick: { fill: color.chartAxisText, fontSize: text["2xs"], fontFamily: font.mono, fontVariantNumeric: "tabular-nums" },
  x: { fill: color.chartAxisText, fontSize: text["2xs"] },
  xActive: { fill: color.contentPrimary },
  band: { fill: color.fillSubtle },
  hit: { fill: "none", pointerEvents: "all" },
  /** Only the data end is rounded; the clip scales with the bar while it grows from the baseline. */
  bar: {
    clipPath: `inset(0 round ${chart.barRadius} ${chart.barRadius} 0 0)`,
    transformBox: "fill-box",
    transformOrigin: "center bottom",
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    animationName: { default: grow, [media.reducedMotion]: "none" },
    animationDuration: duration.slow,
    animationTimingFunction: ease.out,
    animationFillMode: "backwards",
  },
  delay: (group: number) => ({ animationDelay: `calc(${group} * ${local.stagger})` }),
  dim: { opacity: local.dim },
  /** One series needs no colour to tell it apart, so it is drawn in ink. */
  barInk: { fill: color.contentPrimary },
  bar1: { fill: color.chart1 },
  bar2: { fill: color.chart2 },
  bar3: { fill: color.chart3 },
  bar4: { fill: color.chart4 },
  bar5: { fill: color.chart5 },
  bar6: { fill: color.chart6 },
  bar7: { fill: color.chart7 },
  bar8: { fill: color.chart8 },
  tip: {
    position: "absolute",
    zIndex: z.overlay,
    display: "grid",
    gap: space[1],
    paddingBlock: space["1_5"],
    paddingInline: space[2],
    backgroundColor: color.surfaceOverlay,
    borderRadius: radius.md,
    boxShadow: shadow.overlay,
    color: color.contentPrimary,
    fontSize: text.xs,
    lineHeight: local.leading,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    translate: `-50% calc(-100% - ${space[2]})`,
    animationName: { default: tipIn, [media.reducedMotion]: "none" },
    animationDuration: duration.fast,
    animationTimingFunction: ease.out,
  },
  tipStart: { translate: `0 calc(-100% - ${space[2]})` },
  tipEnd: { translate: `-100% calc(-100% - ${space[2]})` },
  tipAt: (left: string, top: string) => ({ left, top }),
  tipLabel: { color: color.contentSecondary },
  tipRow: { display: "flex", alignItems: "center", gap: space["1_5"] },
  tipName: { color: color.contentSecondary },
  tipNameCurrent: { color: color.contentPrimary, fontWeight: weight.medium },
  /** The value always follows a name, so it always keeps its distance. */
  tipValue: {
    marginInlineStart: "auto",
    paddingInlineStart: space[3],
    fontFamily: font.mono,
    fontVariantNumeric: "tabular-nums",
    fontWeight: weight.medium,
  },
  swatch: {
    flex: "none",
    inlineSize: space[2],
    blockSize: space[2],
    borderRadius: radius.xs,
  },
  swatchInk: { backgroundColor: color.contentPrimary },
  swatch1: { backgroundColor: color.chart1 },
  swatch2: { backgroundColor: color.chart2 },
  swatch3: { backgroundColor: color.chart3 },
  swatch4: { backgroundColor: color.chart4 },
  swatch5: { backgroundColor: color.chart5 },
  swatch6: { backgroundColor: color.chart6 },
  swatch7: { backgroundColor: color.chart7 },
  swatch8: { backgroundColor: color.chart8 },
  legend: {
    display: "flex",
    flexWrap: "wrap",
    rowGap: space[1],
    columnGap: space[4],
    margin: 0,
    padding: 0,
    listStyle: "none",
    color: color.contentSecondary,
    fontSize: text.xs,
    lineHeight: local.leading,
  },
  legendItem: { display: "inline-flex", alignItems: "center", gap: space["1_5"] },
  sr: {
    position: "absolute",
    inlineSize: "1px",
    blockSize: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

const barFill = [styles.bar1, styles.bar2, styles.bar3, styles.bar4, styles.bar5, styles.bar6, styles.bar7, styles.bar8] as const
const swatchFill = [styles.swatch1, styles.swatch2, styles.swatch3, styles.swatch4, styles.swatch5, styles.swatch6, styles.swatch7, styles.swatch8] as const

const valueFormat = new Intl.NumberFormat("en-US")
const tickFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 })
const defaultValue = (value: number) => valueFormat.format(value)
const defaultTick = (value: number) => tickFormat.format(value)
const clean = (value: number | undefined) => typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0

/** Four or so round steps that end at or above the tallest bar. */
function scale(peak: number) {
  const max = peak > 0 ? peak : 1
  const rough = max / 4
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const unit = rough / magnitude
  const step = (unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10) * magnitude
  const count = Math.max(Math.ceil(max / step - 1e-9), 1)
  return { top: step * count, ticks: Array.from({ length: count + 1 }, (_, i) => Number((step * i).toPrecision(12))) }
}

const PAD_TOP = 8
const PAD_BOTTOM = 22
const PAD_END = 2
const BAR_GAP = 2
const BAR_MAX = 44

export function BarChart({ label, data, series, labels, height = 220, formatValue = defaultValue, formatTick = defaultTick, hideLegend, className, xstyle, ...props }: BarChartProps) {
  const plotRef = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(480)
  const [active, setActive] = React.useState<number | null>(null)

  React.useEffect(() => {
    const node = plotRef.current
    if (!node || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(entries => {
      const next = Math.round(entries[0]?.contentRect.width ?? 0)
      if (next > 0) setWidth(next)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const groups = data ? data.map(datum => datum.label) : labels ?? []
  const rows = data ? [{ name: "Value", values: data.map(datum => datum.value) }] : series ?? []
  const multi = !data
  const perGroup = Math.max(rows.length, 1)
  const count = groups.length * rows.length
  const valueAt = (group: number, row: number) => clean(rows[row]?.values[group])

  const peak = Math.max(0, ...rows.flatMap(row => groups.map((_, group) => clean(row.values[group]))))
  const { top, ticks } = scale(peak)
  const tickLabels = ticks.map(formatTick)
  const padStart = Math.max(1, ...tickLabels.map(text => text.length)) * 6 + 12
  const plotWidth = Math.max(width - padStart - PAD_END, 1)
  const plotHeight = Math.max(height - PAD_TOP - PAD_BOTTOM, 1)
  const baseline = PAD_TOP + plotHeight
  const band = plotWidth / Math.max(groups.length, 1)
  const gap = perGroup > 1 ? BAR_GAP : 0
  const groupWidth = Math.min(band * 0.7, BAR_MAX * perGroup + gap * (perGroup - 1))
  const barWidth = Math.max((groupWidth - gap * (perGroup - 1)) / perGroup, 1)
  const labelEvery = Math.max(1, Math.ceil((Math.max(1, ...groups.map(text => text.length)) * 6 + 8) / band))

  const barAt = (group: number, row: number) => {
    const value = valueAt(group, row)
    const tall = value > 0 ? Math.max(value / top * plotHeight, 1) : 0
    return { x: padStart + band * group + (band - groupWidth) / 2 + row * (barWidth + gap), y: baseline - tall, tall, value }
  }

  const current = active !== null && active < count ? active : null
  const activeGroup = current === null ? null : Math.floor(current / perGroup)
  const activeRow = current === null ? 0 : current % perGroup
  const tip = activeGroup === null ? null : barAt(activeGroup, activeRow)
  const tipX = tip ? tip.x + barWidth / 2 : 0
  const tipY = tip ? Math.max(tip.y, (multi ? 30 + 18 * rows.length : 30) + 8) : 0
  const align = tipX < width * 0.25 ? "start" : tipX > width * 0.75 ? "end" : "center"
  const announcement = activeGroup === null || !tip ? "" : groups[activeGroup] + ", " + (multi ? rows[activeRow].name + ": " : "") + formatValue(tip.value)

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!count) return
    let next: number | null = null
    if (event.key === "ArrowRight") next = Math.min((current ?? -1) + 1, count - 1)
    else if (event.key === "ArrowLeft") next = Math.max((current ?? count) - 1, 0)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = count - 1
    else if (event.key === "Escape") { setActive(null); return }
    if (next === null) return
    event.preventDefault()
    setActive(next)
  }

  const single = rows.length === 1
  const barTone = (row: number) => single ? styles.barInk : barFill[row % 8]
  const swatchTone = (row: number) => single ? styles.swatchInk : swatchFill[row % 8]
  const sx = stylex.props(styles.root, xstyle)

  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div
        ref={plotRef}
        {...stylex.props(styles.plot)}
        role="img"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => { if (count) setActive(value => value ?? 0) }}
        onBlur={() => setActive(null)}
      >
        <svg
          {...stylex.props(styles.svg)}
          viewBox={"0 0 " + width + " " + height}
          height={height}
          aria-hidden="true"
          focusable="false"
          onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null) }}
        >
          {activeGroup !== null && <rect {...stylex.props(styles.band)} x={padStart + band * activeGroup} y={PAD_TOP} width={band} height={plotHeight} />}
          {ticks.map((tick, i) => {
            const y = baseline - tick / top * plotHeight
            return <g key={tick}>
              {i > 0 && <line {...stylex.props(styles.grid)} x1={padStart} x2={width - PAD_END} y1={y} y2={y} />}
              <text {...stylex.props(styles.tick)} x={padStart - 8} y={y} dy="0.32em" textAnchor="end">{tickLabels[i]}</text>
            </g>
          })}
          {groups.map((group, g) => rows.map((row, s) => {
            const bar = barAt(g, s)
            if (!bar.tall) return null
            return <rect
              key={g + "-" + s}
              {...stylex.props(styles.bar, styles.delay(g), barTone(s), activeGroup !== null && activeGroup !== g && styles.dim)}
              x={bar.x}
              y={bar.y}
              width={barWidth}
              height={bar.tall}
            />
          }))}
          <line {...stylex.props(styles.axis)} x1={padStart} x2={width - PAD_END} y1={baseline} y2={baseline} />
          {groups.map((group, g) => g % labelEvery === 0 && (
            <text key={g} {...stylex.props(styles.x, activeGroup === g && styles.xActive)} x={padStart + band * g + band / 2} y={height - 6} textAnchor="middle">{group}</text>
          ))}
          {groups.map((group, g) => rows.map((row, s) => {
            const bar = barAt(g, s)
            const start = s === 0 ? padStart + band * g : bar.x - gap / 2
            const end = s === rows.length - 1 ? padStart + band * (g + 1) : bar.x + barWidth + gap / 2
            return <rect key={g + "-" + s} {...stylex.props(styles.hit)} x={start} y={PAD_TOP} width={Math.max(end - start, 0)} height={plotHeight} onPointerEnter={() => setActive(g * perGroup + s)} />
          }))}
        </svg>
        {tip && activeGroup !== null && (
          <div {...stylex.props(styles.tip, align === "start" && styles.tipStart, align === "end" && styles.tipEnd, styles.tipAt(tipX + "px", tipY + "px"))} aria-hidden="true">
            {multi
              ? <>
                <span {...stylex.props(styles.tipLabel)}>{groups[activeGroup]}</span>
                {rows.map((row, s) => (
                  <span key={s} {...stylex.props(styles.tipRow)}>
                    <span {...stylex.props(styles.swatch, swatchTone(s))} />
                    <span {...stylex.props(styles.tipName, s === activeRow && styles.tipNameCurrent)}>{row.name}</span>
                    <span {...stylex.props(styles.tipValue)}>{formatValue(valueAt(activeGroup, s))}</span>
                  </span>
                ))}
              </>
              : <span {...stylex.props(styles.tipRow)}>
                <span {...stylex.props(styles.tipName)}>{groups[activeGroup]}</span>
                <span {...stylex.props(styles.tipValue)}>{formatValue(tip.value)}</span>
              </span>}
          </div>
        )}
      </div>
      {multi && !hideLegend && rows.length > 0 && (
        <ul {...stylex.props(styles.legend)}>
          {rows.map((row, s) => <li key={s} {...stylex.props(styles.legendItem)}><span {...stylex.props(styles.swatch, swatchTone(s))} aria-hidden="true" />{row.name}</li>)}
        </ul>
      )}
      <span {...stylex.props(styles.sr)} aria-live="polite">{announcement}</span>
      <table {...stylex.props(styles.sr)}>
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Label</th>
            {rows.map((row, s) => <th key={s} scope="col">{row.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {groups.map((group, g) => (
            <tr key={g}>
              <th scope="row">{group}</th>
              {rows.map((row, s) => <td key={s}>{formatValue(valueAt(g, s))}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
