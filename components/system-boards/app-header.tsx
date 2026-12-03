import { Bell, CircleHelp, LayoutGrid } from "lucide-react"
import { AppHeader, AppHeaderAccount, AppHeaderTool } from "@/registry/wlkr/app-header"
import { Input } from "@/registry/wlkr/input"

const tools = <>
  <AppHeaderTool label="Help"><CircleHelp aria-hidden="true" /></AppHeaderTool>
  <AppHeaderTool label="Notifications" unread><Bell aria-hidden="true" /></AppHeaderTool>
  <AppHeaderTool label="Unavailable" disabled><Bell aria-hidden="true" /></AppHeaderTool>
</>
const search = <Input type="search" aria-label="Search" placeholder="Search" />

/** The header whole, without optional slots and at phone width, for the System page. */
export default function AppHeaderBoard() {
  return <>
    <div className="sys-board-row"><code>full</code><div style={{ overflowX: "auto" }}>
      <div style={{ zoom: .7, width: 960, flex: "none" }}>
        <AppHeader home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }} search={search} tools={tools} account={<AppHeaderAccount name="Avery Quinn" />} />
      </div>
    </div></div>
    <div className="sys-board-row"><code>minimal</code><div>
      <AppHeader home={{ label: "Northline", href: "#" }} account={<AppHeaderAccount name="Avery Quinn" aria-expanded />} />
    </div></div>
    <div className="sys-board-row"><code>phone</code><div>
      <div style={{ width: 375, maxWidth: "100%" }}>
        <AppHeader home={{ label: "A workspace with a long name", href: "#", icon: <LayoutGrid /> }} search={search} tools={tools} account={<AppHeaderAccount name="Avery Quinn" />} />
      </div>
    </div></div>
  </>
}
