"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ChartMarker, chartColor, useChartHighlight, type ChartColor, type ChartLegendSeries } from "@/registry/wlkr/chart-legend"
import type { LayoutStyles } from "./layout"
import { chart, color, duration, ease, focus, font, media, radius, shadow, space, text, weight, z } from "./tokens.stylex"

export type LineChartPoint = { time: number; value: number | null }
export type LineChartSeries = Omit<ChartLegendSeries, "color" | "mark"> & { color?: ChartColor; points: readonly LineChartPoint[] }
export type LineChartProps = Omit<React.ComponentProps<"div">, "children" | "style"> & {
  label: string
  series: readonly LineChartSeries[]
  unit?: string
  /** Where the chart sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const day = 86_400_000
const month = 30 * day
const valueText = new Intl.NumberFormat("en", { maximumSignificantDigits: 8 })
const axisText = new Intl.NumberFormat("en", { notation: "compact", maximumSignificantDigits: 3 })
const dateText = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" })
const dateTimeText = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "medium", timeZone: "UTC" })
const yearTick = new Intl.DateTimeFormat("en", { month: "short", year: "2-digit", timeZone: "UTC" })
const monthTick = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" })
const dayTick = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" })
const timeTick = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" })
const secondTick = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "UTC" })

/** Values only LineChart has. Everything else comes from the tokens. */
const local = {
  /** Series other than the highlighted one fade to this. */
  dim: 0.22,
  /** The plot grows with its container's width, between the two heights below. */
  plotGrow: "34cqi",
  leading: 1.4,
}

const styles = stylex.create({
  root: {
    containerType: "inline-size",
    minInlineSize: 0,
    color: color.contentPrimary,
    fontFamily: "inherit",
  },
  /** One series needs no colour to tell it apart, so it is drawn in ink. */
  single: { "--wlkr-chart-1": color.contentPrimary },
  plot: {
    position: "relative",
    borderRadius: radius.sm,
    touchAction: "pan-y",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  svg: {
    display: "block",
    inlineSize: "100%",
    blockSize: `clamp(calc(${space[20]} * 2.5), ${local.plotGrow}, calc(${space[20]} * 3.25))`,
    overflow: "visible",
    fontFamily: "inherit",
    fontSize: text.xs,
  },
  rule: { shapeRendering: "crispEdges", strokeWidth: chart.ruleWidth },
  grid: { stroke: color.chartGrid },
  axis: { stroke: color.chartAxis },
  guide: { stroke: color.chartAxis, strokeDasharray: `${space[1]} ${space[1]}` },
  tick: { fill: color.chartAxisText, fontFamily: font.mono, fontVariantNumeric: "tabular-nums" },
  label: {
    fill: color.contentPrimary,
    paintOrder: "stroke",
    stroke: color.surfaceRaised,
    strokeWidth: chart.ringWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  line: {
    fill: "none",
    strokeWidth: chart.lineWidth,
    strokeLinejoin: "round",
    strokeLinecap: "round",
  },
  line1: { stroke: color.chart1 },
  line2: { stroke: color.chart2 },
  line3: { stroke: color.chart3 },
  line4: { stroke: color.chart4 },
  line5: { stroke: color.chart5 },
  line6: { stroke: color.chart6 },
  line7: { stroke: color.chart7 },
  line8: { stroke: color.chart8 },
  series: {
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  dimmed: { opacity: local.dim },
  marker: {
    paintOrder: "stroke",
    stroke: color.surfaceRaised,
    strokeWidth: `calc(${chart.ringWidth} * 2)`,
    strokeLinejoin: "round",
  },
  /** The readout sits beside the guide, on whichever side has room; a narrow chart pins it to the end. */
  readout: {
    boxSizing: "border-box",
    position: "absolute",
    insetBlockStart: space[2],
    insetInlineStart: { default: `calc(var(--wlkr-line-chart-readout-x) + ${space[2]})`, "@container (width < 260px)": "auto" },
    insetInlineEnd: { default: null, "@container (width < 260px)": 0 },
    zIndex: z.overlay,
    maxInlineSize: { default: `calc(50% - ${space[2]})`, "@container (width < 260px)": "100%" },
    paddingBlock: space["1_5"],
    paddingInline: space["2_5"],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    boxShadow: shadow.overlay,
    color: color.contentPrimary,
    fontSize: text.xs,
    lineHeight: local.leading,
    overflowWrap: "anywhere",
    pointerEvents: "none",
  },
  readoutEnd: {
    insetInlineStart: "auto",
    insetInlineEnd: { default: `calc(100% - var(--wlkr-line-chart-readout-x) + ${space[2]})`, "@container (width < 260px)": 0 },
  },
  readoutAt: (x: string) => ({ "--wlkr-line-chart-readout-x": x }),
  readoutDate: { fontWeight: weight.semibold },
  readoutList: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) auto",
    rowGap: space["1_5"],
    columnGap: space[2],
    marginBlockStart: space["1_5"],
    marginBlockEnd: 0,
    marginInline: 0,
  },
  value: {
    margin: 0,
    textAlign: "end",
    fontFamily: font.mono,
    fontVariantNumeric: "tabular-nums",
  },
  data: { marginBlockStart: space[2], fontSize: text.xs },
  summary: {
    width: "fit-content",
    paddingBlock: space[1],
    color: color.contentSecondary,
    borderRadius: radius.sm,
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  tableWrap: { overflowX: "auto", marginBlockStart: space[1] },
  table: { inlineSize: "100%", borderCollapse: "collapse" },
  cell: {
    paddingBlock: space[1],
    paddingInline: space[2],
    borderBlockEndWidth: chart.ruleWidth,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: color.chartGrid,
  },
  head: { textAlign: "start", fontWeight: weight.medium },
  empty: {
    display: "grid",
    minBlockSize: `calc(${space[20]} * 2.5)`,
    placeItems: "center",
    margin: 0,
    color: color.chartAxisText,
    fontSize: text.xs,
  },
  sr: {
    position: "absolute",
    inlineSize: "1px",
    blockSize: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const lineStroke = [styles.line1, styles.line2, styles.line3, styles.line4, styles.line5, styles.line6, styles.line7, styles.line8] as const
const markerClass = stylex.props(styles.marker).className

type PlotSize = { width: number; height: number; text: number; gap: number; point: number }

function prepare(series: readonly LineChartSeries[]) {
  const times = new Set<number>()
  let min = 0
  let max = 0
  const lines = series.map(({ id, label, color, points }, index) => {
    const values = new Map<number, number | null>()
    for (const { time, value } of points) {
      if (Number.isFinite(time) && Math.abs(time) <= 8.64e15) values.set(time, Number.isFinite(value) ? value : null)
    }
    for (const [time, value] of values) {
      if (value === null) continue
      times.add(time)
      min = Math.min(min, value)
      max = Math.max(max, value)
    }
    const ordered = [...values].toSorted(([a], [b]) => a - b)
    return { id, label, color: chartColor(index, color), values, points: ordered, lastPoint: ordered.findLast(([, value]) => value !== null) }
  })
  return { lines, times: [...times].toSorted((a, b) => a - b), min, max }
}

function gridTicks(min: number, max: number) {
  const rawStep = (max / 4 - min / 4) || 1 / 4
  const magnitude = 10 ** Math.floor(Math.log10(rawStep))
  if (magnitude === 0 || max > Number.MAX_VALUE / 2 || min < -Number.MAX_VALUE / 2) {
    return [...new Set([min, min / 2, 0, max / 2, max])]
  }
  const step = ([1, 2, 2.5, 5, 10].find(multiplier => multiplier * magnitude >= rawStep) ?? 10) * magnitude
  const first = Math.floor(min / step)
  const last = max === min ? first + 4 : Math.ceil(max / step)
  return Array.from({ length: last - first + 1 }, (_, index) => Number(((first + index) * step).toPrecision(12)))
}

function plotLayout(size: PlotSize, data: ReturnType<typeof prepare>, unit: string) {
  const { width, height, text, gap, point } = size
  const yTicks = gridTicks(data.min, data.max)
  const displayY = (value: number) => `${axisText.format(value)}${unit}`
  const left = Math.min(width / 3, Math.ceil(Math.max(...yTicks.map(value => displayY(value).length)) * text * .65 + gap))
  const right = Math.max(left + 1, width - point)
  const top = gap
  const bottom = height - gap - text * 1.5
  const yMin = yTicks[0]
  const yMax = yTicks[yTicks.length - 1]
  const y = (value: number) => {
    const span = yMax - yMin
    const ratio = Number.isFinite(span) ? (value - yMin) / span : (value / 2 - yMin / 2) / (yMax / 2 - yMin / 2)
    return bottom - ratio * (bottom - top)
  }
  const start = data.times[0]
  const end = data.times[data.times.length - 1]
  const span = end - start
  const x = (time: number) => span ? left + (time - start) / span * (right - left) : (left + right) / 2

  const crossesYear = new Date(start).getUTCFullYear() !== new Date(end).getUTCFullYear()
  const tickFormat = span === 0 ? dayTick : span < 60 * 60_000 ? secondTick : span < day ? timeTick : span < 5 * month ? dayTick : crossesYear ? yearTick : monthTick
  const ticks = data.times.map(time => ({ time, label: tickFormat.format(time) }))
  // The first and last dates sit inside the plot's ends; the rest are centred on their point.
  const extent = (tick: (typeof ticks)[number]) => {
    const tickWidth = tick.label.length * text * .65
    const tickStart = x(tick.time) - (tick.time === start ? 0 : tick.time === end ? tickWidth : tickWidth / 2)
    return [tickStart, tickStart + tickWidth]
  }
  const clear = (picked: typeof ticks) => picked.every((tick, index) => index === 0 ||
    (tick.label !== picked[index - 1].label && extent(tick)[0] >= extent(picked[index - 1])[1] + gap))
  // As many dates as fit, keeping the first and the last.
  const greedy: typeof ticks = []
  for (const [index, tick] of ticks.entries()) {
    const final = ticks[ticks.length - 1]
    if (index > 0 && index < ticks.length - 1 && !clear([tick, final])) continue
    if (greedy.length && !clear([greedy[greedy.length - 1], tick])) continue
    greedy.push(tick)
  }
  // Prefer an even step counted back from the latest date, unless it would drop most of them.
  let xTicks = greedy
  for (let stride = 1; stride <= ticks.length; stride++) {
    const picked = ticks.filter((_, index) => (ticks.length - 1 - index) % stride === 0)
    if (!clear(picked)) continue
    if (picked.length * 2 > greedy.length) xTicks = picked
    break
  }

  return { size, left, right, top, bottom, x, y, xTicks, yTicks, displayY, span }
}

function linePath(points: readonly [number, number | null][], x: (time: number) => number, y: (value: number) => number) {
  let drawing = false
  let path = ""
  for (const [time, value] of points) {
    if (value === null) {
      drawing = false
      continue
    }
    path += `${drawing ? "L" : "M"}${x(time)},${y(value)}`
    drawing = true
  }
  return path
}

function nearestTime(times: readonly number[], time: number) {
  let left = 0
  let right = times.length - 1
  while (left < right) {
    const middle = (left + right) >>> 1
    if (times[middle] < time) left = middle + 1
    else right = middle
  }
  return left > 0 && time - times[left - 1] <= times[left] - time ? times[left - 1] : times[left]
}

export function LineChart({ label, series, unit = "", className, xstyle, ...props }: LineChartProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const helpId = React.useId()
  const [size, setSize] = React.useState<PlotSize | null>(null)
  const [keyboard, setKeyboard] = React.useState<number | null>(null)
  const [pointer, setPointer] = React.useState<number | null>(null)
  const highlighted = useChartHighlight()
  const data = React.useMemo(() => prepare(series), [series])
  const hasData = data.times.length > 0

  React.useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const measure = () => {
      const bounds = svg.getBoundingClientRect()
      const css = getComputedStyle(svg)
      setSize({
        width: bounds.width,
        height: bounds.height,
        text: parseFloat(css.fontSize),
        gap: parseFloat(css.getPropertyValue("--wlkr-space-2")),
        point: parseFloat(css.getPropertyValue("--wlkr-chart-point-size")),
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(svg)
    return () => observer.disconnect()
  }, [hasData])

  const layout = size && size.width > 0 && hasData ? plotLayout(size, data, unit) : null
  const active = pointer ?? keyboard
  const selected = active !== null && data.times.includes(active) ? active : null
  const timeSpan = (data.times.at(-1) ?? 0) - (data.times[0] ?? 0)
  const date = (time: number) => (timeSpan > 0 && timeSpan < day ? dateTimeText : dateText).format(time)
  const format = (value?: number | null) => value == null ? "—" : `${valueText.format(value)}${unit}`
  const head = stylex.props(styles.cell, styles.head)
  const cell = stylex.props(styles.cell, styles.value)
  const table = hasData && <table {...stylex.props(styles.table)} aria-label={label}>
    <thead><tr><th {...head} scope="col">Date</th>{data.lines.map(line => <th {...head} key={line.id} scope="col">{line.label}</th>)}</tr></thead>
    <tbody>{data.times.map(time => <tr key={time}>
      <th {...head} scope="row">{date(time)}</th>
      {data.lines.map(line => <td {...cell} key={line.id}>{format(line.values.get(time))}</td>)}
    </tr>)}</tbody>
  </table>

  function readPointer(event: React.PointerEvent<HTMLDivElement>) {
    if (!layout) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    if (x < layout.left || x > layout.right || y < layout.top || y > layout.bottom) {
      setPointer(null)
      return
    }
    const ratio = (x - layout.left) / (layout.right - layout.left)
    const time = nearestTime(data.times, data.times[0] + ratio * layout.span)
    const touch = event.pointerType === "touch"
    setPointer(previous => touch && previous === time ? null : time)
  }

  function readKeyboard(event: React.KeyboardEvent<HTMLDivElement>) {
    const last = data.times.length - 1
    const index = keyboard === null ? 0 : Math.max(0, data.times.indexOf(keyboard))
    const destinations: Record<string, number> = { ArrowLeft: Math.max(0, index - 1), ArrowRight: Math.min(last, index + 1), Home: 0, End: last }
    if (event.key === "Escape") {
      setPointer(null)
      setKeyboard(null)
    } else if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault()
      setPointer(null)
      setKeyboard(data.times[destinations[event.key]])
    }
  }

  const sx = stylex.props(styles.root, series.length === 1 && styles.single, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      {!hasData ? <p {...stylex.props(styles.empty)}>No data</p> : <>
        <span id={helpId} {...stylex.props(styles.sr)}>Use Left and Right to read each date. Home and End jump to the first and last dates. Escape clears the readout.</span>
        <div
          {...stylex.props(styles.plot)}
          role="group"
          aria-label={label}
          aria-describedby={helpId}
          tabIndex={0}
          onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setKeyboard(data.times[0]) }}
          onBlur={() => setKeyboard(null)}
          onKeyDown={readKeyboard}
          onPointerMove={event => { if (event.pointerType !== "touch") readPointer(event) }}
          onPointerLeave={event => { if (event.pointerType !== "touch") setPointer(null) }}
          onPointerUp={event => { if (event.pointerType === "touch") readPointer(event) }}
        >
          <svg ref={svgRef} {...stylex.props(styles.svg)} aria-hidden="true" viewBox={size ? `0 0 ${size.width} ${size.height}` : undefined}>
            {layout && <>
              {layout.yTicks.map(value => {
                const y = layout.y(value)
                return <g key={value}>
                  <line {...stylex.props(styles.rule, value === 0 ? styles.axis : styles.grid)} x1={layout.left} x2={layout.right} y1={y} y2={y} />
                  <text {...stylex.props(styles.tick)} x={layout.left - layout.size.gap / 2} y={y} textAnchor="end" dominantBaseline="central">{layout.displayY(value)}</text>
                </g>
              })}
              <line {...stylex.props(styles.rule, styles.axis)} x1={layout.left} x2={layout.left} y1={layout.top} y2={layout.bottom} />
              <line {...stylex.props(styles.rule, styles.axis)} x1={layout.left} x2={layout.right} y1={layout.bottom} y2={layout.bottom} />
              {layout.xTicks.map(({ time, label: tick }) => {
                const x = layout.x(time)
                const anchor = data.times.length === 1 ? "middle" : time === data.times[0] ? "start" : time === data.times.at(-1) ? "end" : "middle"
                return <g key={time}>
                  <line {...stylex.props(styles.rule, styles.axis)} x1={x} x2={x} y1={layout.bottom} y2={layout.bottom + layout.size.gap / 2} />
                  <text {...stylex.props(styles.tick)} x={x} y={layout.bottom + layout.size.gap + layout.size.text / 2} textAnchor={anchor} dominantBaseline="central">{tick}</text>
                </g>
              })}
              {selected !== null && <line {...stylex.props(styles.rule, styles.guide)} x1={layout.x(selected)} x2={layout.x(selected)} y1={layout.top} y2={layout.bottom} />}
              {data.lines.map(line => <g key={line.id} {...stylex.props(styles.series, highlighted !== null && highlighted !== line.id && styles.dimmed)}>
                <path {...stylex.props(styles.line, lineStroke[line.color - 1])} d={linePath(line.points, layout.x, layout.y)} />
                {line.points.map(([time, value], index) => {
                  const isolated = line.points[index - 1]?.[1] == null && line.points[index + 1]?.[1] == null
                  const labeled = line.color >= 7 && line.lastPoint?.[0] === time
                  if (value === null || (data.times.length > 12 && time !== selected && !isolated && !labeled)) return null
                  const diameter = layout.size.point
                  const transform = `translate(${layout.x(time) - diameter / 2} ${layout.y(value) - diameter / 2}) scale(${diameter / 16})`
                  return <g key={time} transform={transform}><ChartMarker color={line.color} className={markerClass} /></g>
                })}
              </g>)}
              {data.lines.filter(line => line.color >= 7).map(line => {
                const point = line.lastPoint
                if (!point || point[1] === null) return null
                const x = layout.x(point[0])
                const y = layout.y(point[1])
                const isRight = x > layout.size.width / 2
                const isBelow = line.color === 8 && y + layout.size.text * 2 < layout.bottom || y < layout.top + layout.size.text
                const offset = layout.size.point / 2
                const available = isRight ? x - layout.left : layout.right - x
                const length = Math.max(1, Math.floor((available - offset) / (layout.size.text * .65)))
                const name = line.label.length <= length ? line.label : line.label.slice(0, length - 1) + "…"
                return <text key={line.id} {...stylex.props(styles.label, styles.series, highlighted !== null && highlighted !== line.id && styles.dimmed)}
                  x={x + (isRight ? -offset : offset)} y={y + (isBelow ? offset + layout.size.text : -offset)}
                  textAnchor={isRight ? "end" : "start"}>{name}</text>
              })}
            </>}
          </svg>
          {layout && selected !== null && <div aria-hidden="true"
            {...stylex.props(styles.readout, layout.x(selected) > layout.size.width / 2 && styles.readoutEnd, styles.readoutAt(`${layout.x(selected)}px`))}>
            <div {...stylex.props(styles.readoutDate)}>{date(selected)}</div>
            <dl {...stylex.props(styles.readoutList)}>{data.lines.map(line => <React.Fragment key={line.id}><dt>{line.label}</dt><dd {...stylex.props(styles.value)}>{format(line.values.get(selected))}</dd></React.Fragment>)}</dl>
          </div>}
        </div>
        <span {...stylex.props(styles.sr)} role="status">{keyboard !== null && data.times.includes(keyboard)
          ? `${date(keyboard)}. ${data.lines.map(line => `${line.label}: ${line.values.get(keyboard) == null ? "No value" : format(line.values.get(keyboard))}`).join(". ")}`
          : ""}</span>
        {data.lines.length > 1 ? <details {...stylex.props(styles.data)}>
          <summary {...stylex.props(styles.summary)}>Chart data</summary>
          <div {...stylex.props(styles.tableWrap)}>{table}</div>
        </details> : <div {...stylex.props(styles.sr)}>{table}</div>}
      </>}
    </div>
  )
}
