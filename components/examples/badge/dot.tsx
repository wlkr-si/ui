import { Badge } from "@/registry/wlkr/badge"

export default function BadgeDot() {
  return <div className="flex items-center gap-[var(--wlkr-space-2)]">
    <span>Updates</span>
    <Badge variant="dot" tone="brand" aria-label="Unread" />
  </div>
}
