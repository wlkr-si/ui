"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type BarChartDatum = { label: string; value: number }
export type BarChartSeries = { name: string; values: number[] }
type BarChartBase = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  label: string
  height?: number
  formatValue?: (value: number) => string
  formatTick?: (value: number) => string
  hideLegend?: boolean
}
export type BarChartProps = BarChartBase & (
  | { data: BarChartDatum[]; series?: undefined; labels?: undefined }
  | { series: BarChartSeries[]; labels: string[]; data?: undefined }
)

const styles = `
.wlkr-bar-chart {
  --wlkr-bar-chart-i: 0;
  --wlkr-bar-chart-dim: 0.4;
  --wlkr-bar-chart-stagger: calc(var(--wlkr-duration-fast) / 6);
  --wlkr-bar-chart-color: var(--wlkr-chart-1);
  box-sizing: border-box;
  display: grid;
  gap: var(--wlkr-space-3);
  inline-size: 100%;
  min-inline-size: 0;
  color: var(--wlkr-content-primary);
  font-family: inherit;
}
/* One series needs no colour to tell it apart, so it is drawn in ink. */
.wlkr-bar-chart[data-single] { --wlkr-chart-1: var(--wlkr-content-primary); }
.wlkr-bar-chart [data-series="1"] { --wlkr-bar-chart-color: var(--wlkr-chart-1); }
.wlkr-bar-chart [data-series="2"] { --wlkr-bar-chart-color: var(--wlkr-chart-2); }
.wlkr-bar-chart [data-series="3"] { --wlkr-bar-chart-color: var(--wlkr-chart-3); }
.wlkr-bar-chart [data-series="4"] { --wlkr-bar-chart-color: var(--wlkr-chart-4); }
.wlkr-bar-chart [data-series="5"] { --wlkr-bar-chart-color: var(--wlkr-chart-5); }
.wlkr-bar-chart [data-series="6"] { --wlkr-bar-chart-color: var(--wlkr-chart-6); }
.wlkr-bar-chart [data-series="7"] { --wlkr-bar-chart-color: var(--wlkr-chart-7); }
.wlkr-bar-chart [data-series="8"] { --wlkr-bar-chart-color: var(--wlkr-chart-8); }
.wlkr-bar-chart-plot {
  position: relative;
  min-inline-size: 0;
  border-radius: var(--wlkr-radius-sm);
}
.wlkr-bar-chart-plot:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-bar-chart-svg { display: block; inline-size: 100%; overflow: visible; direction: ltr; }
.wlkr-bar-chart-grid { stroke: var(--wlkr-chart-grid); stroke-width: var(--wlkr-chart-rule-width); shape-rendering: crispEdges; }
.wlkr-bar-chart-axis { stroke: var(--wlkr-chart-axis); stroke-width: var(--wlkr-chart-rule-width); shape-rendering: crispEdges; }
.wlkr-bar-chart-tick,
.wlkr-bar-chart-x { fill: var(--wlkr-chart-axis-text); font-size: var(--wlkr-text-2xs); }
.wlkr-bar-chart-tick { font-family: var(--wlkr-font-mono); font-variant-numeric: tabular-nums; }
.wlkr-bar-chart-x[data-active] { fill: var(--wlkr-content-primary); }
.wlkr-bar-chart-band { fill: var(--wlkr-fill-subtle); }
.wlkr-bar-chart-hit { fill: none; pointer-events: all; }
/* Only the data end is rounded; the clip scales with the bar while it grows from the baseline. */
.wlkr-bar-chart-bar {
  fill: var(--wlkr-bar-chart-color);
  clip-path: inset(0 round var(--wlkr-chart-bar-radius) var(--wlkr-chart-bar-radius) 0 0);
  transform-box: fill-box;
  transform-origin: center bottom;
  transition: opacity var(--wlkr-duration-fast) var(--wlkr-ease-out);
  animation: wlkr-bar-chart-grow var(--wlkr-duration-slow) var(--wlkr-ease-out) backwards;
  animation-delay: calc(var(--wlkr-bar-chart-i) * var(--wlkr-bar-chart-stagger));
}
.wlkr-bar-chart-bar[data-dim] { opacity: var(--wlkr-bar-chart-dim); }
@keyframes wlkr-bar-chart-grow {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
.wlkr-bar-chart-tip {
  position: absolute;
  z-index: var(--wlkr-z-overlay);
  display: grid;
  gap: var(--wlkr-space-1);
  padding: var(--wlkr-space-1_5) var(--wlkr-space-2);
  background: var(--wlkr-surface-overlay);
  border: 0;
  border-radius: var(--wlkr-radius-md);
  box-shadow: var(--wlkr-shadow-overlay);
  color: var(--wlkr-content-primary);
  font-size: var(--wlkr-text-xs);
  line-height: 1.3;
  white-space: nowrap;
  pointer-events: none;
  translate: -50% calc(-100% - var(--wlkr-space-2));
  animation: wlkr-bar-chart-tip-in var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-bar-chart-tip[data-align=start] { translate: 0 calc(-100% - var(--wlkr-space-2)); }
.wlkr-bar-chart-tip[data-align=end] { translate: -100% calc(-100% - var(--wlkr-space-2)); }
@keyframes wlkr-bar-chart-tip-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
.wlkr-bar-chart-tip-label { color: var(--wlkr-content-secondary); }
.wlkr-bar-chart-tip-row { display: flex; align-items: center; gap: var(--wlkr-space-1_5); }
.wlkr-bar-chart-tip-name { color: var(--wlkr-content-secondary); }
.wlkr-bar-chart-tip-row[data-current] .wlkr-bar-chart-tip-name { color: var(--wlkr-content-primary); font-weight: var(--wlkr-weight-medium); }
.wlkr-bar-chart-tip-value {
  margin-inline-start: auto;
  font-family: var(--wlkr-font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: var(--wlkr-weight-medium);
}
.wlkr-bar-chart-tip-name + .wlkr-bar-chart-tip-value { padding-inline-start: var(--wlkr-space-3); }
.wlkr-bar-chart-swatch {
  flex: none;
  inline-size: var(--wlkr-space-2);
  block-size: var(--wlkr-space-2);
  background: var(--wlkr-bar-chart-color);
  border-radius: var(--wlkr-radius-xs);
}
.wlkr-bar-chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--wlkr-space-1) var(--wlkr-space-4);
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-xs);
  line-height: 1.3;
}
.wlkr-bar-chart-legend li { display: inline-flex; align-items: center; gap: var(--wlkr-space-1_5); }
.wlkr-bar-chart-sr {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-bar-chart-bar { animation: none; transition: none; }
  .wlkr-bar-chart-tip { animation: none; }
}
`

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

export function BarChart({ label, data, series, labels, height = 220, formatValue = defaultValue, formatTick = defaultTick, hideLegend, className, ...props }: BarChartProps) {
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

  return <>
    <style href="wlkr-bar-chart" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-bar-chart", className)} data-single={rows.length === 1 || undefined}>
      <div
        ref={plotRef}
        className="wlkr-bar-chart-plot"
        role="img"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => { if (count) setActive(value => value ?? 0) }}
        onBlur={() => setActive(null)}
      >
        <svg
          className="wlkr-bar-chart-svg"
          viewBox={"0 0 " + width + " " + height}
          height={height}
          aria-hidden="true"
          focusable="false"
          onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null) }}
        >
          {activeGroup !== null && <rect className="wlkr-bar-chart-band" x={padStart + band * activeGroup} y={PAD_TOP} width={band} height={plotHeight} />}
          {ticks.map((tick, i) => {
            const y = baseline - tick / top * plotHeight
            return <g key={tick}>
              {i > 0 && <line className="wlkr-bar-chart-grid" x1={padStart} x2={width - PAD_END} y1={y} y2={y} />}
              <text className="wlkr-bar-chart-tick" x={padStart - 8} y={y} dy="0.32em" textAnchor="end">{tickLabels[i]}</text>
            </g>
          })}
          {groups.map((group, g) => rows.map((row, s) => {
            const bar = barAt(g, s)
            if (!bar.tall) return null
            return <rect
              key={g + "-" + s}
              className="wlkr-bar-chart-bar"
              data-series={s % 8 + 1}
              data-dim={activeGroup !== null && activeGroup !== g || undefined}
              x={bar.x}
              y={bar.y}
              width={barWidth}
              height={bar.tall}
              style={{ "--wlkr-bar-chart-i": g } as React.CSSProperties}
            />
          }))}
          <line className="wlkr-bar-chart-axis" x1={padStart} x2={width - PAD_END} y1={baseline} y2={baseline} />
          {groups.map((group, g) => g % labelEvery === 0 && (
            <text key={g} className="wlkr-bar-chart-x" data-active={activeGroup === g || undefined} x={padStart + band * g + band / 2} y={height - 6} textAnchor="middle">{group}</text>
          ))}
          {groups.map((group, g) => rows.map((row, s) => {
            const bar = barAt(g, s)
            const start = s === 0 ? padStart + band * g : bar.x - gap / 2
            const end = s === rows.length - 1 ? padStart + band * (g + 1) : bar.x + barWidth + gap / 2
            return <rect key={g + "-" + s} className="wlkr-bar-chart-hit" x={start} y={PAD_TOP} width={Math.max(end - start, 0)} height={plotHeight} onPointerEnter={() => setActive(g * perGroup + s)} />
          }))}
        </svg>
        {tip && activeGroup !== null && (
          <div className="wlkr-bar-chart-tip" aria-hidden="true" data-align={align} style={{ left: tipX, top: tipY }}>
            {multi
              ? <>
                <span className="wlkr-bar-chart-tip-label">{groups[activeGroup]}</span>
                {rows.map((row, s) => (
                  <span key={s} className="wlkr-bar-chart-tip-row" data-series={s % 8 + 1} data-current={s === activeRow || undefined}>
                    <span className="wlkr-bar-chart-swatch" />
                    <span className="wlkr-bar-chart-tip-name">{row.name}</span>
                    <span className="wlkr-bar-chart-tip-value">{formatValue(valueAt(activeGroup, s))}</span>
                  </span>
                ))}
              </>
              : <span className="wlkr-bar-chart-tip-row">
                <span className="wlkr-bar-chart-tip-name">{groups[activeGroup]}</span>
                <span className="wlkr-bar-chart-tip-value">{formatValue(tip.value)}</span>
              </span>}
          </div>
        )}
      </div>
      {multi && !hideLegend && rows.length > 0 && (
        <ul className="wlkr-bar-chart-legend">
          {rows.map((row, s) => <li key={s} data-series={s % 8 + 1}><span className="wlkr-bar-chart-swatch" aria-hidden="true" />{row.name}</li>)}
        </ul>
      )}
      <span className="wlkr-bar-chart-sr" aria-live="polite">{announcement}</span>
      <table className="wlkr-bar-chart-sr">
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
  </>
}
