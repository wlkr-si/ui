import { Check, Clock, GitMerge, Rocket, X } from "lucide-react"
import { Timeline, TimelineItem } from "@/registry/wlkr/timeline"

export default function TimelineIcons() {
  return (
    <Timeline className="max-w-sm">
      <TimelineItem icon={<Rocket />} tone="brand" title="Release 0.30.0 shipped" time="Dec 4" dateTime="2026-12-04" />
      <TimelineItem icon={<Check />} tone="success" title="Billing migration finished" time="Dec 3" dateTime="2026-12-03">
        All 1,284 invoices moved without changes.
      </TimelineItem>
      <TimelineItem icon={<Clock />} tone="warning" title="Import slowed down" time="Dec 2" dateTime="2026-12-02">
        The queue took 14 minutes longer than usual.
      </TimelineItem>
      <TimelineItem icon={<X />} tone="danger" title="Webhook delivery failed" time="Dec 2" dateTime="2026-12-02" />
      <TimelineItem icon={<GitMerge />} title="Search branch merged" time="Dec 1" dateTime="2026-12-01" />
    </Timeline>
  )
}
