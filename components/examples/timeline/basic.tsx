import { Timeline, TimelineItem } from "@/registry/wlkr/timeline"

export default function TimelineBasic() {
  return (
    <Timeline className="max-w-sm">
      <TimelineItem title="Deployed to production" time="09:42" dateTime="2026-12-04T09:42" tone="success">
        Release 0.30.0 is live for every workspace.
      </TimelineItem>
      <TimelineItem title="Checks passed" time="09:40" dateTime="2026-12-04T09:40" />
      <TimelineItem title="Build started" time="09:38" dateTime="2026-12-04T09:38" />
      <TimelineItem title="Pull request merged" time="09:37" dateTime="2026-12-04T09:37" />
    </Timeline>
  )
}
