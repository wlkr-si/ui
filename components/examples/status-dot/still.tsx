import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusDotStill() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-5)]">
    <StatusDot status="live" pulse={false}>Connected</StatusDot>
    <StatusDot status="error" pulse>Incident open</StatusDot>
  </div>
}
