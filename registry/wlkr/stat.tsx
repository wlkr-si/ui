import * as React from "react"
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

export type StatTrend = {
  direction: "up" | "down" | "flat"
  value: React.ReactNode
  /** Whether the change is good news. Defaults to success for up, danger for down and neutral for flat. */
  tone?: "success" | "danger" | "neutral"
}
export type StatProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  note?: React.ReactNode
  trend?: StatTrend
  /** A small mark beside the label that says what is being counted. */
  icon?: React.ReactNode
  /** A small chart, such as a Sparkline, across the foot of the tile. */
  chart?: React.ReactNode
  /** Sets the stat on a flat tint of the page. Leave it off unless space alone cannot separate it. */
  tint?: boolean
}
export type StatsProps = React.ComponentProps<"div">

const styles = `
.wlkr-stat {
  --wlkr-stat-chars: 8;
  --wlkr-stat-value-fit: calc(100cqi / (var(--wlkr-stat-chars) * 0.58));
  box-sizing: border-box; display: flex; flex-direction: column;
  min-width: 0; gap: var(--wlkr-space-1_5);
  color: var(--wlkr-content-primary); font-family: inherit; overflow-wrap: anywhere;
}
/* By default a stat draws nothing around its figure. */
.wlkr-stat[data-tint] { padding: var(--wlkr-space-4); border-radius: var(--wlkr-radius-xl); background: var(--wlkr-surface-raised); }
.wlkr-stat-label { margin: 0; font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-semibold); line-height: 1.4; }
.wlkr-stat-head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--wlkr-space-2); }
.wlkr-stat-head > .wlkr-stat-label { min-width: 0; }
.wlkr-stat-icon { display: inline-grid; flex: none; color: var(--wlkr-content-secondary); }
.wlkr-stat-icon svg { width: var(--wlkr-control-icon-md); height: var(--wlkr-control-icon-md); margin-block: var(--wlkr-space-0_5); }
.wlkr-stat-value {
  margin: 0; font-family: inherit; letter-spacing: -0.02em;
  font-weight: var(--wlkr-weight-semibold); font-variant-numeric: tabular-nums; line-height: 1.1;
  font-size: clamp(var(--wlkr-text-md), var(--wlkr-stat-value-fit), var(--wlkr-text-2xl));
}
.wlkr-stat-reading { direction: ltr; unicode-bidi: isolate; }
.wlkr-stat-note { margin: 0; color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-sm); line-height: 1.5; }
.wlkr-stat-trend {
  position: relative; display: flex; align-self: flex-start; align-items: center; gap: var(--wlkr-space-0_5); max-width: 100%; margin: 0; color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-medium); font-variant-numeric: tabular-nums; line-height: 1.5;
}
.wlkr-stat-trend[data-tone=success] { color: var(--wlkr-success); }
.wlkr-stat-trend[data-tone=danger] { color: var(--wlkr-danger); }
.wlkr-stat-trend svg { flex: none; width: var(--wlkr-control-icon-xs); height: var(--wlkr-control-icon-xs); }
.wlkr-stat-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.wlkr-stat-chart { min-width: 0; margin-top: auto; padding-top: var(--wlkr-space-1_5); }
.wlkr-stat .wlkr-stat-chart > * { display: block; width: 100%; }
/* Inside Stats the grid sets each tile's width, so a tile can measure itself and fit a long reading. */
.wlkr-stats > .wlkr-stat { container: wlkr-stat / inline-size; }
.wlkr-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); min-width: 0; gap: var(--wlkr-space-6); margin: 0; }
.wlkr-stats:has(> .wlkr-stat[data-tint]) { gap: var(--wlkr-space-2); }
@media (forced-colors: active) { .wlkr-stat[data-tint] { outline: var(--wlkr-control-border) solid CanvasText; } }
.wlkr-stat:focus-visible, .wlkr-stats:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
@media (min-width: 56.25em) {
  .wlkr-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
`

const trends = {
  up: { Icon: ArrowUp, name: "Up", tone: "success" },
  down: { Icon: ArrowDown, name: "Down", tone: "danger" },
  flat: { Icon: ArrowRight, name: "No change", tone: "neutral" },
} as const

function Trend({ direction, value, tone }: StatTrend) {
  const { Icon, name, tone: usual } = trends[direction]
  return <p className="wlkr-stat-trend" data-tone={tone ?? usual}>
    <Icon aria-hidden="true" />
    <span className="wlkr-stat-sr">{name} </span>
    <span className="wlkr-stat-reading">{value}</span>
  </p>
}

export function Stat({ label, value, note, trend, icon, chart, tint, className, style, ...props }: StatProps) {
  // A long reading steps its size down to fit the tile instead of overflowing or being cut off.
  const chars = typeof value === "string" || typeof value === "number" ? String(value).length : undefined
  const name = <p className="wlkr-stat-label">{label}</p>
  return <>
    <style href="wlkr-stat" precedence="default">{styles}</style>
    <div {...props} style={chars ? { ...style, ["--wlkr-stat-chars" as string]: chars } : style} className={cn("wlkr-stat", className)} data-tint={tint || undefined}>
      {icon != null ? <div className="wlkr-stat-head">{name}<span className="wlkr-stat-icon" aria-hidden="true">{icon}</span></div> : name}
      <p className="wlkr-stat-value"><span className="wlkr-stat-reading">{value}</span></p>
      {trend && <Trend {...trend} />}
      {note != null && <p className="wlkr-stat-note">{note}</p>}
      {chart != null && <div className="wlkr-stat-chart">{chart}</div>}
    </div>
  </>
}
export function Stats({ className, children, ...props }: StatsProps) {
  return <>
    <style href="wlkr-stat" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-stats", className)}>{children}</div>
  </>
}
