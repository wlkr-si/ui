import { BarChart3, House, Inbox, LayoutGrid, Users } from "lucide-react"
import { AppHeader } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Card, CardContent } from "@/registry/wlkr/card"
import { NavRail } from "@/registry/wlkr/nav-rail"
import { SidePanel } from "@/registry/wlkr/side-panel"
import { Sidebar } from "@/registry/wlkr/sidebar"
import { StatusBar } from "@/registry/wlkr/status-bar"

export default function AppShellDefault() {
  return <AppShell
    mainAs="div"
    style={{ height: 440 }}
    header={<AppHeader home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }} />}
    rail={<NavRail current="home" items={[
      { id: "home", label: "Home", icon: <House />, href: "#" },
      { id: "directory", label: "Directory", icon: <Users />, href: "#" },
      { id: "insights", label: "Insights", icon: <BarChart3 />, href: "#" },
    ]} />}
    sidebar={<Sidebar title="Workspace" current="overview" groups={[{ id: "pages", items: [
      { id: "overview", label: "Overview", icon: <House />, href: "#" },
      { id: "inbox", label: "Inbox", icon: <Inbox />, href: "#", count: 4 },
    ] }]} />}
    panel={<SidePanel><Card><CardContent>Side panel</CardContent></Card></SidePanel>}
    statusBar={<StatusBar status="Sample data" meta="v1.0" />}
  >
    <Card><CardContent>Main content</CardContent></Card>
  </AppShell>
}
