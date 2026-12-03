import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusDotSmall() {
  return <StatusDot status="live" size="sm" className="text-[length:var(--wlkr-text-xs)]">All systems normal</StatusDot>
}
