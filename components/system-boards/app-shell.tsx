import { House, LayoutGrid, Users } from "lucide-react"
import { AppHeader } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Card, CardContent } from "@/registry/wlkr/card"
import { NavRail } from "@/registry/wlkr/nav-rail"
import { SidePanel } from "@/registry/wlkr/side-panel"
import { Sidebar } from "@/registry/wlkr/sidebar"
import { StatusBar } from "@/registry/wlkr/status-bar"

// A hairline edge, so each frame reads against the board.
const edge = "border-[length:var(--wlkr-control-border)] border-[color:var(--wlkr-border-default)]"
// Each frame keeps its true width, so its own breakpoints apply, and is zoomed out to fit the board.
const widths = [["full", 1180, .45], ["≤1100", 1000, .53], ["≤900", 760, .7], ["≤640", 375, 1]] as const

/** The frame at the widths where it sheds a region, for the System page. */
export default function AppShellBoard() {
  return <>
    {widths.map(([label, width, zoom]) => <div key={label} className="sys-board-row">
      <code>{label}</code>
      <div style={{ overflowX: "auto" }}><div style={{ zoom, width, flex: "none" }}><AppShell
        mainAs="div"
        height={480}
        className={edge}
        header={<AppHeader home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }} />}
        rail={<NavRail current="home" items={[{ id: "home", label: "Home", icon: <House /> }, { id: "people", label: "People", icon: <Users /> }]} />}
        sidebar={<Sidebar title="Workspace" current="overview" groups={[{ id: "pages", items: [{ id: "overview", label: "Overview" }, { id: "inbox", label: "Inbox", count: 4 }] }]} />}
        panel={<SidePanel><Card><CardContent>Side panel</CardContent></Card></SidePanel>}
        statusBar={<StatusBar status="Sample data" meta="v1.0" />}
      ><Card><CardContent>Main</CardContent></Card></AppShell></div></div>
    </div>)}
  </>
}
