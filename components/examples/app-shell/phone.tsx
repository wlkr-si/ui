import * as stylex from "@stylexjs/stylex"
import { House, Inbox, LayoutGrid, Users } from "lucide-react"
import { AppHeader } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Card, CardContent } from "@/registry/wlkr/card"
import { Input } from "@/registry/wlkr/input"
import { NavRail } from "@/registry/wlkr/nav-rail"
import { SidePanel } from "@/registry/wlkr/side-panel"
import { Sidebar } from "@/registry/wlkr/sidebar"
import { StatusBar } from "@/registry/wlkr/status-bar"

// A phone-sized frame, centred, with a hairline edge so it reads against the page.
const layout = stylex.create({ phone: { maxWidth: 375, marginInline: "auto" } })
const edge = "border-[length:var(--wlkr-control-border)] border-[color:var(--wlkr-border-default)]"

export default function AppShellPhone() {
  return <AppShell
    mainAs="div"
    height={520}
    xstyle={layout.phone}
    className={edge}
    header={<AppHeader
      home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }}
      search={<Input type="search" aria-label="Search workspace" placeholder="Search workspace" />}
    />}
    rail={<NavRail current="home" items={[
      { id: "home", label: "Home", icon: <House />, href: "#" },
      { id: "directory", label: "Directory", icon: <Users />, href: "#" },
    ]} />}
    sidebar={<Sidebar title="Workspace" current="overview" groups={[{ id: "pages", items: [
      { id: "overview", label: "Overview", icon: <House />, href: "#" },
      { id: "inbox", label: "Inbox", icon: <Inbox />, href: "#", count: 4 },
    ] }]} />}
    panel={<SidePanel><Card><CardContent>Side panel, under the content</CardContent></Card></SidePanel>}
    statusBar={<StatusBar status="Sample data" meta="v1.0" />}
  >
    <Card><CardContent>Open the menu for the sections and pages</CardContent></Card>
  </AppShell>
}
