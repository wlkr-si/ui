import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusDotSquare() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-5)]">
    <StatusDot status="live" shape="square">Live</StatusDot>
    <StatusDot status="idle" shape="square">Idle</StatusDot>
  </div>
}
