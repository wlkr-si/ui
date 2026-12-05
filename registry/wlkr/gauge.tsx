import type * as React from "react"
import { cn } from "@/lib/utils"

export type GaugeTone = "neutral" | "success" | "warning" | "danger"
export type GaugeSize = "sm" | "default" | "lg"
export type GaugeProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  label: string
  value: number
  min?: number
  max?: number
  format?: (value: number) => string
  tone?: GaugeTone
  size?: GaugeSize
  hideRange?: boolean
}

const styles = `
.wlkr-gauge {
  --wlkr-gauge-stroke: 7;
  --wlkr-gauge-size: calc(var(--wlkr-space-20) * 2);
  --wlkr-gauge-value-text: var(--wlkr-text-2xl);
  --wlkr-gauge-ink: var(--wlkr-action-primary);
  box-sizing: border-box;
  position: relative;
  display: inline-grid;
  justify-items: center;
  inline-size: var(--wlkr-gauge-size);
  max-inline-size: 100%;
  font-family: inherit;
}
.wlkr-gauge[data-size=sm] { --wlkr-gauge-size: calc(var(--wlkr-space-12) * 2 + var(--wlkr-space-6)); --wlkr-gauge-value-text: var(--wlkr-text-lg); --wlkr-gauge-stroke: 8; }
.wlkr-gauge[data-size=lg] { --wlkr-gauge-size: calc(var(--wlkr-space-20) * 3); --wlkr-gauge-value-text: var(--wlkr-text-4xl); --wlkr-gauge-stroke: 6; }
.wlkr-gauge[data-tone=success] { --wlkr-gauge-ink: var(--wlkr-success); }
.wlkr-gauge[data-tone=warning] { --wlkr-gauge-ink: var(--wlkr-warning); }
.wlkr-gauge[data-tone=danger] { --wlkr-gauge-ink: var(--wlkr-danger); }
.wlkr-gauge-dial { display: block; inline-size: 100%; block-size: auto; overflow: visible; }
.wlkr-gauge-track, .wlkr-gauge-arc { fill: none; stroke-width: var(--wlkr-gauge-stroke); stroke-linecap: round; }
.wlkr-gauge-track { stroke: var(--wlkr-fill-secondary); }
.wlkr-gauge-arc {
  stroke: var(--wlkr-gauge-ink);
  transition: stroke-dasharray var(--wlkr-duration-slow) var(--wlkr-ease-out), stroke var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-gauge-readout {
  position: absolute;
  inset-inline: 0;
  inset-block-end: var(--wlkr-space-5);
  display: grid;
  justify-items: center;
  gap: var(--wlkr-space-0_5);
  pointer-events: none;
}
.wlkr-gauge[data-range=false] .wlkr-gauge-readout { inset-block-end: 0; }
.wlkr-gauge-value {
  color: var(--wlkr-content-primary);
  font-family: var(--wlkr-font-mono);
  font-size: var(--wlkr-gauge-value-text);
  font-weight: var(--wlkr-weight-medium);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
.wlkr-gauge-label { color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-xs); line-height: 1.2; text-align: center; }
.wlkr-gauge-range {
  display: flex;
  justify-content: space-between;
  inline-size: 100%;
  box-sizing: border-box;
  padding-inline: var(--wlkr-space-1);
  margin-block-start: var(--wlkr-space-1);
  color: var(--wlkr-chart-axis-text);
  font-family: var(--wlkr-font-mono);
  font-size: var(--wlkr-text-2xs);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-gauge-arc { transition: none; }
}
`

const round = (value: number) => Math.round(value * 100) / 100

export function Gauge({ label, value, min = 0, max = 100, format, tone = "neutral", size = "default", hideRange, className, ...props }: GaugeProps) {
  const low = Number.isFinite(min) ? min : 0
  const high = Number.isFinite(max) && max > low ? max : low + 100
  const current = Number.isFinite(value) ? Math.min(Math.max(value, low), high) : low
  const share = (current - low) / (high - low) * 100
  const show = format ?? ((reading: number) => low === 0 && high === 100 ? `${Math.round(reading)}%` : String(round(reading)))

  return <>
    <style href="wlkr-gauge" precedence="default">{styles}</style>
    <div
      {...props}
      className={cn("wlkr-gauge", className)}
      data-tone={tone}
      data-size={size}
      data-range={!hideRange}
      role="meter"
      aria-label={label}
      aria-valuemin={low}
      aria-valuemax={high}
      aria-valuenow={current}
      aria-valuetext={show(current)}
    >
      <svg className="wlkr-gauge-dial" viewBox="0 0 100 54" aria-hidden="true">
        <path className="wlkr-gauge-track" d="M 6 50 A 44 44 0 0 1 94 50" />
        <path className="wlkr-gauge-arc" d="M 6 50 A 44 44 0 0 1 94 50" pathLength={100} strokeDasharray={`${round(share)} 100`} opacity={share > 0 ? 1 : 0} />
      </svg>
      <div className="wlkr-gauge-readout" aria-hidden="true">
        <span className="wlkr-gauge-value">{show(current)}</span>
        <span className="wlkr-gauge-label">{label}</span>
      </div>
      {!hideRange && <div className="wlkr-gauge-range" aria-hidden="true"><span>{show(low)}</span><span>{show(high)}</span></div>}
    </div>
  </>
}
