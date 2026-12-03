import { Inbox, MessageSquare, Send } from "lucide-react"
import { Sidebar } from "@/registry/wlkr/sidebar"

export default function SidebarCounts() {
  return <Sidebar title="Mail" current="inbox" groups={[{ id: "folders", items: [
    { id: "inbox", label: "Inbox", icon: <Inbox />, count: 12 },
    { id: "mentions", label: "Mentions from other teams", icon: <MessageSquare />, count: 3 },
    { id: "sent", label: "Sent", icon: <Send />, count: 0 },
  ] }]} />
}
