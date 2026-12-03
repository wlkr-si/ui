import { Badge } from "@/registry/wlkr/badge"

export function BadgeDemo() {
  return <div className="flex items-center justify-center gap-[var(--wlkr-space-3)]">
    <Badge variant="count">{3}</Badge>
    <Badge tone="success">Synced</Badge>
    <Badge variant="dot" tone="brand" aria-label="Unread" />
  </div>
}
