import { Bell, CircleHelp, LayoutGrid } from "lucide-react"
import { AppHeader, AppHeaderAccount, AppHeaderTool } from "@/registry/wlkr/app-header"
import { Input } from "@/registry/wlkr/input"

export function AppHeaderDemo() {
  return <AppHeader
    home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }}
    search={<Input type="search" aria-label="Search workspace" placeholder="Search workspace" />}
    tools={<>
      <AppHeaderTool label="Help"><CircleHelp aria-hidden="true" /></AppHeaderTool>
      <AppHeaderTool label="Notifications" unread="2 unread"><Bell aria-hidden="true" /></AppHeaderTool>
    </>}
    account={<AppHeaderAccount name="Avery Quinn" />}
  />
}
