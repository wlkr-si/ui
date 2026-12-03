import { Feed } from "@/registry/wlkr/feed"

export default function FeedPeople() {
  return <div className="w-full" style={{ maxInlineSize: 320 }}>
    <Feed events={[
      { id: "review", avatar: { name: "Mina Chen" }, text: <><strong>Mina Chen</strong> requested a review</>, dateTime: "2026-12-03T15:28:00Z", relativeTime: "2 min ago", unread: true },
      { id: "report", avatar: { name: "Sam Lee" }, text: <><strong>Sam Lee</strong> shared a report</>, dateTime: "2026-12-03T14:30:00Z", relativeTime: "1 hour ago" },
    ]} />
  </div>
}
