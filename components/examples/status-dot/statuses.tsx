import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusDotStatuses() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-5)]">
    <StatusDot status="live">Live</StatusDot>
    <StatusDot status="busy">Building</StatusDot>
    <StatusDot status="warning">Degraded</StatusDot>
    <StatusDot status="error">Down</StatusDot>
    <StatusDot status="idle">Idle</StatusDot>
  </div>
}
