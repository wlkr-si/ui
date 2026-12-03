import { Badge } from "@/registry/wlkr/badge"

export default function BadgeCount() {
  return <div className="flex w-full max-w-[calc(var(--wlkr-space-20)*3)] items-center justify-between gap-[var(--wlkr-space-3)]">
    <span>Inbox</span>
    <Badge variant="count">{3}</Badge>
  </div>
}
