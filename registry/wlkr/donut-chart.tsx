"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type DonutChartDatum = { label: string; value: number }
export type DonutChartProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  label: string
  data: DonutChartDatum[]
  centerLabel?: string
  diameter?: number
  formatValue?: (value: number) => string
  hideLegend?: boolean
}

const styles = `
.wlkr-donut-chart {
  --wlkr-donut-chart-size: 10rem;
  --wlkr-donut-chart-stroke: 0.875rem;
  --wlkr-donut-chart-stroke-active: 1.125rem;
  --wlkr-donut-chart-band: 1.25rem;
  --wlkr-donut-chart-inset: 3.25rem;
  --wlkr-donut-chart-legend-min: 11rem;
  --wlkr-donut-chart-dim: 0.4;
  --wlkr-donut-chart-len: 0px;
  --wlkr-donut-chart-circ: 0px;
  --wlkr-donut-chart-color: var(--wlkr-chart-1);
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--wlkr-space-4) var(--wlkr-space-6);
  inline-size: 100%;
  min-inline-size: 0;
  color: var(--wlkr-content-primary);
  font-family: inherit;
}
.wlkr-donut-chart [data-series="1"] { --wlkr-donut-chart-color: var(--wlkr-chart-1); }
.wlkr-donut-chart [data-series="2"] { --wlkr-donut-chart-color: var(--wlkr-chart-2); }
.wlkr-donut-chart [data-series="3"] { --wlkr-donut-chart-color: var(--wlkr-chart-3); }
.wlkr-donut-chart [data-series="4"] { --wlkr-donut-chart-color: var(--wlkr-chart-4); }
.wlkr-donut-chart [data-series="5"] { --wlkr-donut-chart-color: var(--wlkr-chart-5); }
.wlkr-donut-chart [data-series="6"] { --wlkr-donut-chart-color: var(--wlkr-chart-6); }
.wlkr-donut-chart [data-series="7"] { --wlkr-donut-chart-color: var(--wlkr-chart-7); }
.wlkr-donut-chart [data-series="8"] { --wlkr-donut-chart-color: var(--wlkr-chart-8); }
.wlkr-donut-chart-figure {
  position: relative;
  flex: none;
  inline-size: var(--wlkr-donut-chart-size);
  block-size: var(--wlkr-donut-chart-size);
  border-radius: var(--wlkr-radius-full);
}
.wlkr-donut-chart-figure:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-donut-chart-svg { display: block; inline-size: 100%; block-size: 100%; overflow: visible; }
.wlkr-donut-chart-mask { mask-type: alpha; }
/* One sweep reveals every segment in order, so the ring is drawn once and never re-animates on hover. */
.wlkr-donut-chart-sweep {
  fill: none;
  stroke: var(--wlkr-content-primary);
  stroke-width: var(--wlkr-donut-chart-band);
  animation: wlkr-donut-chart-sweep var(--wlkr-duration-slower) var(--wlkr-ease-out) backwards;
}
@keyframes wlkr-donut-chart-sweep {
  from { stroke-dasharray: 0px var(--wlkr-donut-chart-circ); }
  to { stroke-dasharray: var(--wlkr-donut-chart-circ) var(--wlkr-donut-chart-circ); }
}
.wlkr-donut-chart-track { fill: none; stroke: var(--wlkr-fill-secondary); stroke-width: var(--wlkr-donut-chart-stroke); }
.wlkr-donut-chart-segment {
  fill: none;
  stroke: var(--wlkr-donut-chart-color);
  stroke-width: var(--wlkr-donut-chart-stroke);
  stroke-dasharray: max(0px, calc(var(--wlkr-donut-chart-len) - var(--wlkr-chart-ring-width))) var(--wlkr-donut-chart-circ);
  pointer-events: stroke;
  transition: stroke-width var(--wlkr-duration-fast) var(--wlkr-ease-out), opacity var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-donut-chart-segment[data-solo] { stroke-dasharray: none; }
.wlkr-donut-chart-segment[data-active] { stroke-width: var(--wlkr-donut-chart-stroke-active); }
.wlkr-donut-chart-segment[data-dim] { opacity: var(--wlkr-donut-chart-dim); }
.wlkr-donut-chart-center {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: var(--wlkr-space-0_5);
  margin-inline: auto;
  max-inline-size: calc(100% - var(--wlkr-donut-chart-inset));
  text-align: center;
  pointer-events: none;
}
.wlkr-donut-chart-value {
  max-inline-size: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--wlkr-font-mono);
  font-size: var(--wlkr-text-xl);
  font-variant-numeric: tabular-nums;
  font-weight: var(--wlkr-weight-semibold);
  line-height: 1.1;
}
.wlkr-donut-chart-caption {
  max-inline-size: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-xs);
  line-height: 1.3;
}
.wlkr-donut-chart-legend {
  flex: 1 1 var(--wlkr-donut-chart-legend-min);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  column-gap: var(--wlkr-space-2);
  row-gap: var(--wlkr-space-0_5);
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--wlkr-text-sm);
  line-height: 1.3;
}
.wlkr-donut-chart-legend li {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  align-items: center;
  padding: var(--wlkr-space-1) var(--wlkr-space-2);
  border-radius: var(--wlkr-radius-sm);
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-donut-chart-legend li[data-active] { background-color: var(--wlkr-fill-subtle); }
.wlkr-donut-chart-swatch {
  inline-size: var(--wlkr-space-2);
  block-size: var(--wlkr-space-2);
  background: var(--wlkr-donut-chart-color);
  border-radius: var(--wlkr-radius-xs);
}
.wlkr-donut-chart-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wlkr-donut-chart-amount,
.wlkr-donut-chart-percent { font-family: var(--wlkr-font-mono); font-variant-numeric: tabular-nums; text-align: end; }
.wlkr-donut-chart-amount { color: var(--wlkr-content-secondary); }
.wlkr-donut-chart-percent { color: var(--wlkr-content-tertiary); font-size: var(--wlkr-text-xs); }
.wlkr-donut-chart-sr {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-donut-chart-sweep { animation: none; }
  .wlkr-donut-chart-segment,
  .wlkr-donut-chart-legend li { transition: none; }
}
`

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

export function DonutChart({ label, data, centerLabel = "Total", diameter = 160, formatValue = defaultValue, hideLegend, className, style, ...props }: DonutChartProps) {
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

  return <>
    <style href="wlkr-donut-chart" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-donut-chart", className)} style={{ "--wlkr-donut-chart-size": diameter + "px", ...style } as React.CSSProperties}>
      <div
        className="wlkr-donut-chart-figure"
        role="img"
        aria-label={label + ", " + centerLabel.toLowerCase() + " " + formatValue(total)}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => { if (data.length) setActive(value => value ?? 0) }}
        onBlur={() => setActive(null)}
      >
        <svg
          className="wlkr-donut-chart-svg"
          viewBox={"0 0 " + diameter + " " + diameter}
          aria-hidden="true"
          focusable="false"
          style={{ "--wlkr-donut-chart-circ": circumference + "px" } as React.CSSProperties}
          onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null) }}
        >
          <mask id={maskId} className="wlkr-donut-chart-mask" maskUnits="userSpaceOnUse" x={0} y={0} width={diameter} height={diameter}>
            <circle className="wlkr-donut-chart-sweep" cx={center} cy={center} r={radius} transform={"rotate(-90 " + center + " " + center + ")"} />
          </mask>
          {total === 0 && <circle className="wlkr-donut-chart-track" cx={center} cy={center} r={radius} />}
          <g mask={"url(#" + maskId + ")"}>
            {data.map((datum, i) => values[i] > 0 && (
              <circle
                key={i}
                className="wlkr-donut-chart-segment"
                data-series={i % 8 + 1}
                data-solo={filled === 1 || undefined}
                data-active={current === i || undefined}
                data-dim={current !== null && current !== i || undefined}
                cx={center}
                cy={center}
                r={radius}
                transform={"rotate(" + (starts[i] / total * 360 - 90) + " " + center + " " + center + ")"}
                style={{ "--wlkr-donut-chart-len": values[i] / total * circumference + "px" } as React.CSSProperties}
                onPointerEnter={() => setActive(i)}
              />
            ))}
          </g>
        </svg>
        <div className="wlkr-donut-chart-center" aria-hidden="true">
          <span className="wlkr-donut-chart-value">{formatValue(shown.value)}</span>
          <span className="wlkr-donut-chart-caption">{shown.label}</span>
        </div>
      </div>
      {!hideLegend && data.length > 0 && (
        <ul className="wlkr-donut-chart-legend" onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null) }}>
          {data.map((datum, i) => (
            <li key={i} data-series={i % 8 + 1} data-active={current === i || undefined} onPointerEnter={() => setActive(i)}>
              <span className="wlkr-donut-chart-swatch" aria-hidden="true" />
              <span className="wlkr-donut-chart-name">{datum.label}</span>
              <span className="wlkr-donut-chart-amount">{formatValue(values[i])}</span>
              <span className="wlkr-donut-chart-percent">{percent(values[i], total)}</span>
            </li>
          ))}
        </ul>
      )}
      <span className="wlkr-donut-chart-sr" aria-live="polite">{announcement}</span>
    </div>
  </>
}
