import { Check, GitMerge, Rocket } from "lucide-react"
import { Timeline, TimelineItem } from "@/registry/wlkr/timeline"

export function TimelineDemo() {
  return (
    <Timeline className="max-w-80">
      <TimelineItem icon={<Rocket />} tone="brand" title="Rolling out 0.30.0" time="09:42" current>
        Live for 62% of workspaces.
      </TimelineItem>
      <TimelineItem icon={<Check />} tone="success" title="Checks passed" time="09:40" />
      <TimelineItem icon={<GitMerge />} title="Pull request merged" time="09:37" />
    </Timeline>
  )
}
