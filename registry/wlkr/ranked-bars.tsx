import * as React from "react"
import { cn } from "@/lib/utils"

export type RankedBar = { id?: string; label: string; value: number }
export type RankedBarsProps = Omit<React.ComponentProps<"ol">, "children"> & {
  label: string
  items: readonly RankedBar[]
  max?: number
  unit?: string
  formatValue?: (value: number) => string
}

const number = new Intl.NumberFormat("en", { maximumSignificantDigits: 8 })

const styles = `
.wlkr-ranked-bars {
  display: grid; gap: var(--wlkr-space-3); min-inline-size: 0;
  padding: 0; margin: 0; list-style: none; font-family: inherit;
}
.wlkr-ranked-bars-empty {
  margin: 0; color: var(--wlkr-chart-axis-text); font-size: var(--wlkr-text-xs);
}
.wlkr-ranked-bars-row { display: grid; gap: var(--wlkr-space-1_5); min-inline-size: 0; }
.wlkr-ranked-bars-label {
  display: flex; justify-content: space-between; align-items: baseline; gap: var(--wlkr-space-2);
  color: var(--wlkr-content-primary); font-size: var(--wlkr-text-xs);
  font-weight: var(--wlkr-weight-medium); line-height: 1.4; overflow-wrap: anywhere;
}
.wlkr-ranked-bars-value { flex: none; font-family: var(--wlkr-font-mono); font-variant-numeric: tabular-nums; }
.wlkr-ranked-bars-track {
  position: relative; display: block; block-size: var(--wlkr-chart-point-size);
  border-start-end-radius: var(--wlkr-chart-bar-radius); border-end-end-radius: var(--wlkr-chart-bar-radius);
  background: var(--wlkr-chart-grid);
}
.wlkr-ranked-bars-track::after {
  content: ""; position: absolute; inset-block: 0; inset-inline-start: 0;
  inline-size: var(--wlkr-ranked-bars-fill); border-radius: inherit; background: var(--wlkr-chart-1);
}
.wlkr-ranked-bars-meter {
  position: absolute; inset: 0; inline-size: 100%; block-size: 100%; margin: 0; opacity: 0;
}
@media (forced-colors: active) {
  .wlkr-ranked-bars-track { outline: var(--wlkr-chart-rule-width) solid CanvasText; }
  .wlkr-ranked-bars-track::after { background: Highlight; forced-color-adjust: none; }
}
`

export function RankedBars({ label, items, max, unit = "", formatValue, className, ...props }: RankedBarsProps) {
  const ranked = items.filter(item => Number.isFinite(item.value)).sort((a, b) => b.value - a.value)
  const largest = ranked[0]?.value ?? 0
  const limit = max != null && Number.isFinite(max) && max > 0 ? max : largest > 0 ? largest : 1

  return <>
    <style href="wlkr-ranked-bars" precedence="default">{styles}</style>
    {ranked.length > 0 ? <ol {...props} role="list" aria-label={label} className={cn("wlkr-ranked-bars", className)}>
      {ranked.map(({ id, label: itemLabel, value }, index) => {
        const reading = Math.min(limit, Math.max(0, value))
        const text = formatValue?.(reading) ?? `${number.format(reading)}${unit}`
        return <li key={id ?? index} className="wlkr-ranked-bars-row">
          <span className="wlkr-ranked-bars-label" aria-hidden="true">
            <span>{itemLabel}</span><span className="wlkr-ranked-bars-value">{text}</span>
          </span>
          <span className="wlkr-ranked-bars-track" style={{ "--wlkr-ranked-bars-fill": `${(reading / limit) * 100}%` } as React.CSSProperties}>
            <meter className="wlkr-ranked-bars-meter" min={0} max={limit} value={reading} aria-label={itemLabel} aria-valuetext={text}>{text}</meter>
          </span>
        </li>
      })}
    </ol> : <p className={cn("wlkr-ranked-bars-empty", className)}>No data</p>}
  </>
}
