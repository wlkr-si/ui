import type * as React from "react"
import { cn } from "@/lib/utils"

export type StackedBarSegment = { name: string; value: number }
export type StackedBarProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  label: string
  segments: StackedBarSegment[]
  /** The whole the segments are part of. Defaults to their sum; a larger total leaves the rest of the track empty. */
  total?: number
  format?: (value: number) => string
  hideLegend?: boolean
}

const styles = `
.wlkr-stacked-bar {
  --wlkr-stacked-bar-h: var(--wlkr-space-2);
  box-sizing: border-box;
  display: grid;
  gap: var(--wlkr-space-3);
  inline-size: 100%;
  min-inline-size: 0;
  font-family: inherit;
}
.wlkr-stacked-bar-track {
  display: flex;
  gap: var(--wlkr-chart-ring-width);
  block-size: var(--wlkr-stacked-bar-h);
  overflow: hidden;
  border-radius: var(--wlkr-radius-full);
  background: var(--wlkr-fill-secondary);
  animation: wlkr-stacked-bar-in var(--wlkr-duration-slower) var(--wlkr-ease-out) both;
}
.wlkr-stacked-bar-part { display: block; min-inline-size: var(--wlkr-chart-ring-width); background: var(--wlkr-stacked-bar-ink); }
.wlkr-stacked-bar-rest { display: block; }
.wlkr-stacked-bar [data-series="1"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-1); }
.wlkr-stacked-bar [data-series="2"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-2); }
.wlkr-stacked-bar [data-series="3"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-3); }
.wlkr-stacked-bar [data-series="4"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-4); }
.wlkr-stacked-bar [data-series="5"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-5); }
.wlkr-stacked-bar [data-series="6"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-6); }
.wlkr-stacked-bar [data-series="7"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-7); }
.wlkr-stacked-bar [data-series="8"] { --wlkr-stacked-bar-ink: var(--wlkr-chart-8); }
.wlkr-stacked-bar-legend { display: grid; gap: var(--wlkr-space-1_5); margin: 0; padding: 0; list-style: none; }
.wlkr-stacked-bar-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--wlkr-space-2);
  font-size: var(--wlkr-text-sm);
  line-height: 1.3;
}
.wlkr-stacked-bar-swatch { inline-size: var(--wlkr-space-2); block-size: var(--wlkr-space-2); border-radius: var(--wlkr-radius-xs); background: var(--wlkr-stacked-bar-ink); }
.wlkr-stacked-bar-name { overflow: hidden; color: var(--wlkr-content-primary); text-overflow: ellipsis; white-space: nowrap; }
.wlkr-stacked-bar-value, .wlkr-stacked-bar-share { font-family: var(--wlkr-font-mono); font-size: var(--wlkr-text-xs); font-variant-numeric: tabular-nums; }
.wlkr-stacked-bar-value { color: var(--wlkr-content-primary); }
.wlkr-stacked-bar-share { min-inline-size: 4ch; color: var(--wlkr-content-secondary); text-align: end; }
@keyframes wlkr-stacked-bar-in {
  from { clip-path: inset(0 100% 0 0 round var(--wlkr-radius-full)); }
  to { clip-path: inset(0 0 0 0 round var(--wlkr-radius-full)); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-stacked-bar-track { animation: none; }
}
`

export function StackedBar({ label, segments, total, format = value => value.toLocaleString("en-US"), hideLegend, className, ...props }: StackedBarProps) {
  const parts = segments.map((segment, index) => ({ ...segment, value: Number.isFinite(segment.value) ? Math.max(segment.value, 0) : 0, series: index % 8 + 1 }))
  const sum = parts.reduce((running, part) => running + part.value, 0)
  const whole = typeof total === "number" && Number.isFinite(total) && total > sum ? total : sum
  const share = (value: number) => whole > 0 ? `${Math.round(value / whole * 100)}%` : "0%"

  return <>
    <style href="wlkr-stacked-bar" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-stacked-bar", className)}>
      <div className="wlkr-stacked-bar-track" role="img" aria-label={`${label}: ${parts.map(part => `${part.name} ${share(part.value)}`).join(", ")}`}>
        {parts.filter(part => part.value > 0).map(part => <span key={part.name} className="wlkr-stacked-bar-part" data-series={part.series} style={{ flexGrow: part.value }} />)}
        {whole > sum && <span className="wlkr-stacked-bar-rest" style={{ flexGrow: whole - sum }} />}
      </div>
      {!hideLegend && <ul className="wlkr-stacked-bar-legend">
        {parts.map(part => <li key={part.name} className="wlkr-stacked-bar-row" data-series={part.series}>
          <span className="wlkr-stacked-bar-swatch" aria-hidden="true" />
          <span className="wlkr-stacked-bar-name">{part.name}</span>
          <span className="wlkr-stacked-bar-value">{format(part.value)}</span>
          <span className="wlkr-stacked-bar-share">{share(part.value)}</span>
        </li>)}
      </ul>}
    </div>
  </>
}
