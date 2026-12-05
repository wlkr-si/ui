import { Timeline, TimelineItem } from "@/registry/wlkr/timeline"

export default function TimelineCurrent() {
  return (
    <Timeline className="max-w-sm">
      <TimelineItem title="Workspace created" time="Mon" tone="success" />
      <TimelineItem title="Team invited" time="Tue" tone="success">
        Six of eight people have joined.
      </TimelineItem>
      <TimelineItem title="Importing projects" time="Now" tone="brand" current>
        312 of 480 projects are in.
      </TimelineItem>
      <TimelineItem title="Connect billing" />
      <TimelineItem title="Go live" />
    </Timeline>
  )
}
