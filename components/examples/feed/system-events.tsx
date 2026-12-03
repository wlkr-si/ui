import { CloudUpload, GitBranch } from "lucide-react"
import { Feed } from "@/registry/wlkr/feed"

export default function FeedSystemEvents() {
  return <div className="w-full" style={{ maxInlineSize: 320 }}>
    <Feed events={[
      { id: "backup", icon: <CloudUpload />, text: "Backup completed", dateTime: "2026-12-03T15:25:00Z", relativeTime: "5 min ago" },
      { id: "branch", icon: <GitBranch />, text: "Release branch merged", dateTime: "2026-12-03T14:30:00Z", relativeTime: "1 hour ago" },
    ]} />
  </div>
}
