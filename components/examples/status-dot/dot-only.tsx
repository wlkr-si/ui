import { Bell } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusDotOnly() {
  return <span className="relative inline-flex">
    <Button variant="ghost" size="icon" aria-label="Notifications"><Bell aria-hidden="true" /></Button>
    <StatusDot status="error" size="sm" label="Unread notifications" className="pointer-events-none absolute right-[var(--wlkr-space-1_5)] top-[var(--wlkr-space-1_5)]" />
  </span>
}
