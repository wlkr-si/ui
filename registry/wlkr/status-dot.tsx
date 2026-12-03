import * as React from "react"
import { cn } from "@/lib/utils"

export type StatusDotStatus = "live" | "busy" | "warning" | "error" | "idle"

export type StatusDotProps = Omit<React.ComponentPropsWithRef<"span">, "children"> & {
  status?: StatusDotStatus
  /** Visible label beside the dot. */
  children?: React.ReactNode
  /** Accessible text when there is no visible label. Defaults to the status name. */
  label?: string
  /** Animate the dot. Defaults to on for `live` and `busy`. */
  pulse?: boolean
  shape?: "round" | "square"
  /** Dot size: 6px or 8px. */
  size?: "sm" | "md"
}

const NAMES: Record<StatusDotStatus, string> = { live: "Live", busy: "Busy", warning: "Warning", error: "Error", idle: "Idle" }

const styles = `
.wlkr-status-dot {
  --wlkr-status-dot-size: var(--wlkr-space-2);
  --wlkr-status-dot-color: var(--wlkr-content-tertiary);
  --wlkr-status-dot-cycle: 1.8s;
  --wlkr-status-dot-spread: 2.5;
  position: relative; display: inline-flex; align-items: baseline; gap: var(--wlkr-space-2); max-width: 100%;
  vertical-align: baseline; font-family: inherit;
}
.wlkr-status-dot[data-size=sm] { --wlkr-status-dot-size: var(--wlkr-space-1_5); gap: var(--wlkr-space-1_5); }
.wlkr-status-dot[data-status=live] { --wlkr-status-dot-color: var(--wlkr-brand); }
.wlkr-status-dot[data-status=busy] { --wlkr-status-dot-color: var(--wlkr-content-primary); }
.wlkr-status-dot[data-status=warning] { --wlkr-status-dot-color: var(--wlkr-warning); }
.wlkr-status-dot[data-status=error] { --wlkr-status-dot-color: var(--wlkr-danger); }
.wlkr-status-dot-mark { position: relative; display: inline-flex; flex: none; align-items: center; width: var(--wlkr-status-dot-size); height: 1ex; }
.wlkr-status-dot-core, .wlkr-status-dot-ring {
  box-sizing: border-box; flex: none; width: var(--wlkr-status-dot-size); height: var(--wlkr-status-dot-size);
  border-radius: var(--wlkr-radius-full); background: var(--wlkr-status-dot-color);
}
.wlkr-status-dot[data-status=idle] .wlkr-status-dot-core { background: transparent; border: var(--wlkr-control-border) solid var(--wlkr-status-dot-color); }
.wlkr-status-dot[data-shape=square] :is(.wlkr-status-dot-core, .wlkr-status-dot-ring) { border-radius: 0; }
.wlkr-status-dot-ring { position: absolute; inset-inline-start: 0; opacity: 0; pointer-events: none; }
.wlkr-status-dot[data-motion=ping] .wlkr-status-dot-ring { animation: wlkr-status-dot-ping var(--wlkr-status-dot-cycle) var(--wlkr-ease-out) infinite; }
.wlkr-status-dot[data-motion=blink] .wlkr-status-dot-core { animation: wlkr-status-dot-blink var(--wlkr-status-dot-cycle) var(--wlkr-ease-in-out) infinite; }
.wlkr-status-dot-text { min-width: 0; }
.wlkr-status-dot-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes wlkr-status-dot-ping { 0% { opacity: .5; transform: none; } 70%, 100% { opacity: 0; transform: scale(var(--wlkr-status-dot-spread)); } }
@keyframes wlkr-status-dot-blink { 50% { opacity: .4; } }
@media (prefers-reduced-motion: reduce) {
  .wlkr-status-dot[data-motion] :is(.wlkr-status-dot-core, .wlkr-status-dot-ring) { animation: none; }
}
`

/** A dot and a word. Live things ping; busy things breathe. */
export function StatusDot({ status = "idle", children, label, pulse, shape = "round", size = "md", className, ...props }: StatusDotProps) {
  const safeStatus: StatusDotStatus = status in NAMES ? status : "idle"
  const moving = pulse ?? (safeStatus === "live" || safeStatus === "busy")
  const motion = moving ? (safeStatus === "busy" ? "blink" : "ping") : undefined
  const hasLabel = children !== undefined && children !== null && children !== false && children !== ""
  return <>
    <style href="wlkr-status-dot" precedence="default">{styles}</style>
    <span {...props} className={cn("wlkr-status-dot", className)} data-status={safeStatus} data-shape={shape} data-size={size} data-motion={motion}>
      <span className="wlkr-status-dot-mark" aria-hidden="true">
        <span className="wlkr-status-dot-core" />
        {motion === "ping" && <span className="wlkr-status-dot-ring" />}
      </span>
      {hasLabel ? <span className="wlkr-status-dot-text">{children}</span> : <span className="wlkr-status-dot-sr">{label || NAMES[safeStatus]}</span>}
    </span>
  </>
}
