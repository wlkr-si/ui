import { Check, GitMerge, Rocket } from "lucide-react"
import { Timeline, TimelineItem } from "@/registry/wlkr/timeline"

const sizes = ["sm", "default"] as const

export default function TimelineSizes() {
  return (
    <div className="grid w-full max-w-2xl gap-8 sm:grid-cols-2">
      {sizes.map((size) => (
        <Timeline key={size} size={size}>
          <TimelineItem icon={<Rocket />} tone="brand" title="Released" time="09:42" />
          <TimelineItem icon={<Check />} tone="success" title="Checks passed" time="09:40" />
          <TimelineItem icon={<GitMerge />} title="Merged" time="09:37" />
        </Timeline>
      ))}
    </div>
  )
}
