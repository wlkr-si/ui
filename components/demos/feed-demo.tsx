import * as stylex from "@stylexjs/stylex"
import { Settings, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Feed } from "@/registry/wlkr/feed"

const layout = stylex.create({ card: { maxWidth: 320 } })

export function FeedDemo() {
  return <Card className="w-full" xstyle={layout.card}>
    <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
    <CardContent>
      <Feed aria-label="Recent activity" events={[
        { id: "project", avatar: { name: "Mina Chen" }, text: "Mina Chen created a project", dateTime: "2026-12-03T15:28:00Z", relativeTime: "2 min ago", unread: true },
        { id: "settings", icon: <Settings />, text: "Workspace settings were updated", dateTime: "2026-12-03T15:18:00Z", relativeTime: "12 min ago" },
        { id: "invite", icon: <Users />, text: "3 teammates were invited", dateTime: "2026-12-03T14:30:00Z", relativeTime: "1 hour ago" },
      ]} />
    </CardContent>
  </Card>
}
