"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChartMarker, chartColor, useChartHighlight, type ChartLegendSeries } from "@/registry/wlkr/chart-legend"

export type LineChartPoint = { time: number; value: number | null }
export type LineChartSeries = ChartLegendSeries & { points: readonly LineChartPoint[] }
export type LineChartProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: string
  series: readonly LineChartSeries[]
  unit?: string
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

const styles = `
.wlkr-line-chart {
  --wlkr-line-chart-dim: .22;
  container-type: inline-size; min-inline-size: 0; color: var(--wlkr-content-primary); font-family: inherit;
}
/* One series needs no colour to tell it apart, so it is drawn in ink. */
.wlkr-line-chart[data-single] { --wlkr-chart-1: var(--wlkr-content-primary); }
.wlkr-line-chart-plot {
  position: relative; border-radius: var(--wlkr-radius-sm); touch-action: pan-y;
}
.wlkr-line-chart-plot:focus-visible, .wlkr-line-chart-data > summary:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-line-chart-svg {
  display: block; inline-size: 100%; block-size: clamp(calc(var(--wlkr-space-20) * 2.5), 34cqi, calc(var(--wlkr-space-20) * 3.25));
  overflow: visible; font-family: inherit; font-size: var(--wlkr-text-2xs);
}
.wlkr-line-chart-grid, .wlkr-line-chart-axis, .wlkr-line-chart-guide {
  shape-rendering: crispEdges; stroke-width: var(--wlkr-chart-rule-width);
}
.wlkr-line-chart-grid { stroke: var(--wlkr-chart-grid); }
.wlkr-line-chart-axis, .wlkr-line-chart-guide { stroke: var(--wlkr-chart-axis); }
.wlkr-line-chart-guide { stroke-dasharray: var(--wlkr-space-1) var(--wlkr-space-1); }
.wlkr-line-chart-tick { fill: var(--wlkr-chart-axis-text); font-family: var(--wlkr-font-mono); font-variant-numeric: tabular-nums; }
.wlkr-line-chart-label {
  fill: var(--wlkr-content-primary);
  paint-order: stroke; stroke: var(--wlkr-surface-raised); stroke-width: var(--wlkr-chart-ring-width);
  stroke-linecap: round; stroke-linejoin: round;
}
.wlkr-line-chart-line {
  fill: none; stroke: var(--wlkr-line-chart-color); stroke-width: var(--wlkr-chart-line-width);
  stroke-linejoin: round; stroke-linecap: round;
}
.wlkr-line-chart-series { transition: opacity var(--wlkr-duration-fast) var(--wlkr-ease-out); }
.wlkr-line-chart-series[data-dimmed] { opacity: var(--wlkr-line-chart-dim); }
.wlkr-line-chart-marker {
  paint-order: stroke; stroke: var(--wlkr-surface-raised); stroke-width: calc(var(--wlkr-chart-ring-width) * 2); stroke-linejoin: round;
}
.wlkr-line-chart-readout {
  box-sizing: border-box; position: absolute; inset-block-start: var(--wlkr-space-2); z-index: var(--wlkr-z-overlay);
  inset-inline-start: calc(var(--wlkr-line-chart-readout-x) + var(--wlkr-space-2));
  max-inline-size: calc(50% - var(--wlkr-space-2)); padding: var(--wlkr-space-2) var(--wlkr-space-2_5);
  border: 0; border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); box-shadow: var(--wlkr-shadow-overlay);
  color: var(--wlkr-content-primary); font-size: var(--wlkr-text-2xs); line-height: 1.4;
  overflow-wrap: anywhere; pointer-events: none;
}
.wlkr-line-chart-readout[data-align=end] {
  inset-inline-start: auto; inset-inline-end: calc(100% - var(--wlkr-line-chart-readout-x) + var(--wlkr-space-2));
}
.wlkr-line-chart-readout-date { font-weight: var(--wlkr-weight-semibold); }
.wlkr-line-chart-readout dl {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--wlkr-space-0_5) var(--wlkr-space-2);
  margin: var(--wlkr-space-1) 0 0;
}
.wlkr-line-chart-readout dd, .wlkr-line-chart-table td {
  margin: 0; text-align: end; font-family: var(--wlkr-font-mono); font-variant-numeric: tabular-nums;
}
.wlkr-line-chart-data { margin-block-start: var(--wlkr-space-2); font-size: var(--wlkr-text-2xs); }
.wlkr-line-chart-data > summary {
  width: fit-content; padding-block: var(--wlkr-space-1); color: var(--wlkr-content-secondary);
  border-radius: var(--wlkr-radius-sm); cursor: pointer;
}
.wlkr-line-chart-table-wrap { overflow-x: auto; margin-block-start: var(--wlkr-space-1); }
.wlkr-line-chart-table { inline-size: 100%; border-collapse: collapse; }
.wlkr-line-chart-table :is(th, td) {
  padding: var(--wlkr-space-1) var(--wlkr-space-2); border-block-end: var(--wlkr-chart-rule-width) solid var(--wlkr-chart-grid);
}
.wlkr-line-chart-table th { text-align: start; font-weight: var(--wlkr-weight-medium); }
.wlkr-line-chart-empty {
  display: grid; min-block-size: calc(var(--wlkr-space-20) * 2.5); place-items: center; margin: 0;
  color: var(--wlkr-chart-axis-text); font-size: var(--wlkr-text-xs);
}
.wlkr-line-chart-sr {
  position: absolute; inline-size: 1px; block-size: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
@container (width < 260px) {
  .wlkr-line-chart-readout, .wlkr-line-chart-readout[data-align=end] {
    inset-inline: auto 0; max-inline-size: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-line-chart-series { transition: none; }
}
`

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

export function LineChart({ label, series, unit = "", className, ...props }: LineChartProps) {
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
  const table = hasData && <table className="wlkr-line-chart-table" aria-label={label}>
    <thead><tr><th scope="col">Date</th>{data.lines.map(line => <th key={line.id} scope="col">{line.label}</th>)}</tr></thead>
    <tbody>{data.times.map(time => <tr key={time}>
      <th scope="row">{date(time)}</th>
      {data.lines.map(line => <td key={line.id}>{format(line.values.get(time))}</td>)}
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

  return <>
    <style href="wlkr-line-chart" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-line-chart", className)} data-single={series.length === 1 || undefined}>
      {!hasData ? <p className="wlkr-line-chart-empty">No data</p> : <>
        <span id={helpId} className="wlkr-line-chart-sr">Use Left and Right to read each date. Home and End jump to the first and last dates. Escape clears the readout.</span>
        <div
          className="wlkr-line-chart-plot"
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
          <svg ref={svgRef} className="wlkr-line-chart-svg" aria-hidden="true" viewBox={size ? `0 0 ${size.width} ${size.height}` : undefined}>
            {layout && <>
              {layout.yTicks.map(value => {
                const y = layout.y(value)
                return <g key={value}>
                  <line className={value === 0 ? "wlkr-line-chart-axis" : "wlkr-line-chart-grid"} x1={layout.left} x2={layout.right} y1={y} y2={y} />
                  <text className="wlkr-line-chart-tick" x={layout.left - layout.size.gap / 2} y={y} textAnchor="end" dominantBaseline="central">{layout.displayY(value)}</text>
                </g>
              })}
              <line className="wlkr-line-chart-axis" x1={layout.left} x2={layout.left} y1={layout.top} y2={layout.bottom} />
              <line className="wlkr-line-chart-axis" x1={layout.left} x2={layout.right} y1={layout.bottom} y2={layout.bottom} />
              {layout.xTicks.map(({ time, label: tick }) => {
                const x = layout.x(time)
                const anchor = data.times.length === 1 ? "middle" : time === data.times[0] ? "start" : time === data.times.at(-1) ? "end" : "middle"
                return <g key={time}>
                  <line className="wlkr-line-chart-axis" x1={x} x2={x} y1={layout.bottom} y2={layout.bottom + layout.size.gap / 2} />
                  <text className="wlkr-line-chart-tick" x={x} y={layout.bottom + layout.size.gap + layout.size.text / 2} textAnchor={anchor} dominantBaseline="central">{tick}</text>
                </g>
              })}
              {selected !== null && <line className="wlkr-line-chart-guide" x1={layout.x(selected)} x2={layout.x(selected)} y1={layout.top} y2={layout.bottom} />}
              {data.lines.map(line => <g key={line.id} className="wlkr-line-chart-series" data-dimmed={highlighted !== null && highlighted !== line.id || undefined}
                style={{ "--wlkr-line-chart-color": `var(--wlkr-chart-${line.color})` } as React.CSSProperties}>
                <path className="wlkr-line-chart-line" d={linePath(line.points, layout.x, layout.y)} />
                {line.points.map(([time, value], index) => {
                  const isolated = line.points[index - 1]?.[1] == null && line.points[index + 1]?.[1] == null
                  const labeled = line.color >= 7 && line.lastPoint?.[0] === time
                  if (value === null || (data.times.length > 12 && time !== selected && !isolated && !labeled)) return null
                  const diameter = layout.size.point
                  const transform = `translate(${layout.x(time) - diameter / 2} ${layout.y(value) - diameter / 2}) scale(${diameter / 16})`
                  return <g key={time} transform={transform}><ChartMarker color={line.color} className="wlkr-line-chart-marker" /></g>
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
                const text = line.label.length <= length ? line.label : line.label.slice(0, length - 1) + "…"
                return <text key={line.id} className="wlkr-line-chart-label wlkr-line-chart-series"
                  data-dimmed={highlighted !== null && highlighted !== line.id || undefined}
                  x={x + (isRight ? -offset : offset)} y={y + (isBelow ? offset + layout.size.text : -offset)}
                  textAnchor={isRight ? "end" : "start"}>{text}</text>
              })}
            </>}
          </svg>
          {layout && selected !== null && <div className="wlkr-line-chart-readout" aria-hidden="true"
            data-align={layout.x(selected) > layout.size.width / 2 ? "end" : "start"}
            style={{ "--wlkr-line-chart-readout-x": `${layout.x(selected)}px` } as React.CSSProperties}>
            <div className="wlkr-line-chart-readout-date">{date(selected)}</div>
            <dl>{data.lines.map(line => <React.Fragment key={line.id}><dt>{line.label}</dt><dd>{format(line.values.get(selected))}</dd></React.Fragment>)}</dl>
          </div>}
        </div>
        <span className="wlkr-line-chart-sr" role="status">{keyboard !== null && data.times.includes(keyboard)
          ? `${date(keyboard)}. ${data.lines.map(line => `${line.label}: ${line.values.get(keyboard) == null ? "No value" : format(line.values.get(keyboard))}`).join(". ")}`
          : ""}</span>
        {data.lines.length > 1 ? <details className="wlkr-line-chart-data">
          <summary>Chart data</summary>
          <div className="wlkr-line-chart-table-wrap">{table}</div>
        </details> : <div className="wlkr-line-chart-sr">{table}</div>}
      </>}
    </div>
  </>
}
