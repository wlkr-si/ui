import { Bell, Inbox } from "lucide-react"
import { AppHeader, AppHeaderTool } from "@/registry/wlkr/app-header"

export default function AppHeaderUnread() {
  return <AppHeader
    home={{ label: "Northline", href: "#" }}
    tools={<>
      <AppHeaderTool label="Inbox" unread><Inbox aria-hidden="true" /></AppHeaderTool>
      <AppHeaderTool label="Notifications" unread="3 unread"><Bell aria-hidden="true" /></AppHeaderTool>
    </>}
  />
}
