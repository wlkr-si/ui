"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type ChartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
export type ChartLegendSeries = { id: string; label: string; color?: ChartColor }
export type ChartLegendProps = Omit<React.ComponentProps<"ul">, "children"> & {
  series: readonly ChartLegendSeries[]
}

const colors: readonly ChartColor[] = [1, 2, 3, 4, 5, 6, 7, 8]
const shapes: Record<ChartColor, string> = {
  1: "M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Z",
  2: "M1 1h14v14H1Z",
  3: "M8 0l8 8-8 8-8-8Z",
  4: "M8 0l8 15H0Z",
  5: "M4 0h8l4 8-4 8H4L0 8Z",
  6: "M0 1h16L8 16Z",
  7: "M5 0h6v5h5v6h-5v5H5v-5H0V5h5Z",
  8: "M8 0l2.5 5.5 5.5 2.5-5.5 2.5L8 16l-2.5-5.5L0 8l5.5-2.5Z",
}

const styles = `
.wlkr-chart-legend {
  --wlkr-chart-legend-dim: .55;
  display: flex; flex-wrap: wrap; align-items: center; gap: var(--wlkr-space-1); padding: 0; margin: 0; list-style: none;
  font-family: inherit;
}
.wlkr-chart-legend > li { min-inline-size: 0; }
.wlkr-chart-legend-item {
  -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  box-sizing: border-box; display: flex; align-items: center; gap: var(--wlkr-control-gap-xs);
  min-block-size: var(--wlkr-control-h-xs); max-inline-size: 100%; padding: 0 var(--wlkr-control-px-xs);
  border-radius: var(--wlkr-radius-md); background: transparent; color: var(--wlkr-content-primary);
  font-family: inherit; font-size: var(--wlkr-control-text-xs); font-weight: var(--wlkr-weight-medium);
  line-height: 1.3; text-align: start; overflow-wrap: anywhere;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), opacity var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-chart-legend-item[data-dimmed] { opacity: var(--wlkr-chart-legend-dim); }
.wlkr-chart-legend-item:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-chart-legend-item > svg { display: block; flex: none; inline-size: var(--wlkr-chart-point-size); block-size: var(--wlkr-chart-point-size); }
.wlkr-chart-legend-item:active { background: var(--wlkr-fill-active); transform: scale(var(--wlkr-press-scale)); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-chart-legend-item:hover { background: var(--wlkr-fill-hover); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-chart-legend-item { transition: none; }
  .wlkr-chart-legend-item:active { transform: none; }
}
`

const HighlightContext = React.createContext<{
  highlighted: string | null
  setHighlighted: (id: string | null) => void
} | null>(null)

/** Connects a legend and its plot. ChartCard supplies it for its contents. */
export function ChartLegendScope({ children }: { children: React.ReactNode }) {
  const [highlighted, setHighlighted] = React.useState<string | null>(null)
  return <HighlightContext.Provider value={{ highlighted, setHighlighted }}>{children}</HighlightContext.Provider>
}

export function useChartHighlight() {
  return React.useContext(HighlightContext)?.highlighted ?? null
}

export function chartColor(index: number, color?: ChartColor) {
  return color ?? colors[index % colors.length]
}

export function ChartMarker({ color, className }: { color: ChartColor; className?: string }) {
  return <path className={className} fill={`var(--wlkr-chart-${color})`} d={shapes[color]} vectorEffect="non-scaling-stroke" />
}

export function ChartLegend({ series, className, ...props }: ChartLegendProps) {
  const scope = React.useContext(HighlightContext)
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [focused, setFocused] = React.useState<string | null>(null)
  const highlighted = hovered ?? focused
  const setSharedHighlight = scope?.setHighlighted

  React.useEffect(() => {
    setSharedHighlight?.(highlighted)
    return () => setSharedHighlight?.(null)
  }, [highlighted, setSharedHighlight])

  if (series.length < 2) return null

  return <>
    <style href="wlkr-chart-legend" precedence="default">{styles}</style>
    <ul {...props} role="list" aria-label={props["aria-label"] ?? "Series"} className={cn("wlkr-chart-legend", className)}>
      {series.map(({ id, label, color }, index) => <li key={id}
          tabIndex={0}
          className="wlkr-chart-legend-item"
          data-dimmed={highlighted !== null && highlighted !== id || undefined}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(id) }}
          onPointerLeave={() => setHovered(null)}
          onFocus={() => setFocused(id)}
          onBlur={() => setFocused(null)}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16"><ChartMarker color={chartColor(index, color)} /></svg>
          {label}
      </li>)}
    </ul>
  </>
}
