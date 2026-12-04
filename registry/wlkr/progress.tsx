import type * as React from "react"
import { cn } from "@/lib/utils"

export type ProgressSize = "xs" | "sm" | "default" | "lg"
export type ProgressProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  label: string
  value?: number | null
  max?: number
  valueText?: string
  size?: ProgressSize
  hideLabel?: boolean
  announce?: boolean
}

const styles = `
.wlkr-progress {
  --wlkr-progress-height: var(--wlkr-control-h-md);
  --wlkr-progress-gap: var(--wlkr-control-gap-md);
  --wlkr-progress-text: var(--wlkr-control-text-md);
  box-sizing: border-box;
  display: grid;
  align-content: center;
  gap: var(--wlkr-progress-gap);
  min-block-size: var(--wlkr-progress-height);
  inline-size: 100%;
  min-inline-size: 0;
  font-family: inherit;
}
.wlkr-progress[data-size=xs] {
  --wlkr-progress-height: var(--wlkr-control-h-xs);
  --wlkr-progress-gap: var(--wlkr-control-gap-xs);
  --wlkr-progress-text: var(--wlkr-control-text-xs);
}
.wlkr-progress[data-size=sm] {
  --wlkr-progress-height: var(--wlkr-control-h-sm);
  --wlkr-progress-gap: var(--wlkr-control-gap-sm);
  --wlkr-progress-text: var(--wlkr-control-text-sm);
}
.wlkr-progress[data-size=lg] {
  --wlkr-progress-height: var(--wlkr-control-h-lg);
  --wlkr-progress-gap: var(--wlkr-control-gap-lg);
  --wlkr-progress-text: var(--wlkr-control-text-lg);
}
.wlkr-progress-readout {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--wlkr-space-0_5) var(--wlkr-space-2);
  font-size: var(--wlkr-progress-text);
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.wlkr-progress-label { color: var(--wlkr-content-primary); font-weight: var(--wlkr-weight-medium); }
.wlkr-progress-value { color: var(--wlkr-content-secondary); font-variant-numeric: tabular-nums; }
.wlkr-progress-track {
  position: relative;
  overflow: hidden;
  block-size: var(--wlkr-space-1);
  background: var(--wlkr-fill-secondary);
  border-radius: var(--wlkr-radius-full);
}
/* The fill spans the track and is clipped to the value, so a change animates without relaying out the bar. */
.wlkr-progress-fill {
  --wlkr-progress-rest: 100%;
  display: block;
  block-size: 100%;
  background: var(--wlkr-action-primary);
  border-radius: inherit;
  clip-path: inset(0 var(--wlkr-progress-rest) 0 0 round var(--wlkr-radius-full));
  transition: clip-path var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-progress-fill:dir(rtl) { clip-path: inset(0 0 0 var(--wlkr-progress-rest) round var(--wlkr-radius-full)); }
.wlkr-progress[data-indeterminate] .wlkr-progress-fill {
  --wlkr-progress-travel: 186%;
  position: absolute;
  inset-inline-start: 0;
  inline-size: 35%;
  clip-path: none;
  animation: wlkr-progress-sweep calc(var(--wlkr-duration-slower) * 3) var(--wlkr-ease-in-out) infinite alternate;
}
.wlkr-progress[data-indeterminate] .wlkr-progress-fill:dir(rtl) { --wlkr-progress-travel: -186%; }
@keyframes wlkr-progress-sweep {
  from { transform: translateX(0); }
  to { transform: translateX(var(--wlkr-progress-travel)); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-progress-fill { transition: none; }
  .wlkr-progress[data-indeterminate] .wlkr-progress-fill {
    animation: none;
    inset-inline-start: 0;
    inline-size: 100%;
    background: repeating-linear-gradient(135deg, var(--wlkr-action-primary) 0 var(--wlkr-space-1), transparent var(--wlkr-space-1) var(--wlkr-space-2));
  }
}
`

export function Progress({ label, value, max = 100, valueText, size = "default", hideLabel, announce, className, ...props }: ProgressProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100
  const current = typeof value === "number" && Number.isFinite(value) ? Math.min(Math.max(value, 0), limit) : undefined
  const indeterminate = current === undefined
  const readout = valueText ?? (indeterminate ? "In progress" : `${current} of ${limit} complete`)

  return <>
    <style href="wlkr-progress" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-progress", className)} data-size={size} data-indeterminate={indeterminate || undefined}>
      <div className="wlkr-progress-readout">
        {!hideLabel && <span className="wlkr-progress-label" aria-hidden="true">{label}</span>}
        <span className="wlkr-progress-value" aria-live={announce ? "polite" : undefined} aria-hidden={announce ? undefined : true}>{readout}</span>
      </div>
      <div
        className="wlkr-progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={current}
        aria-valuetext={readout}
      >
        <span className="wlkr-progress-fill" style={indeterminate ? undefined : { "--wlkr-progress-rest": `${100 - current / limit * 100}%` } as React.CSSProperties} />
      </div>
    </div>
  </>
}
