import { Badge } from "@/registry/wlkr/badge"

export default function BadgeStatus() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-2)]">
    <Badge>Draft</Badge>
    <Badge tone="brand">New</Badge>
    <Badge tone="success">Synced</Badge>
    <Badge tone="warning">Pending</Badge>
    <Badge tone="danger">Failed</Badge>
  </div>
}
