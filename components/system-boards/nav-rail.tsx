import { BarChart3, House, Settings, Users } from "lucide-react"
import { NavRail, NavRailLink } from "@/registry/wlkr/nav-rail"

const items = [
  { id: "home", label: "Home", icon: <House /> },
  { id: "people", label: "People", icon: <Users /> },
  { id: "insights", label: "Insights", icon: <BarChart3 /> },
]

/** The rail with its current mark and end slot, for the System page. */
export default function NavRailBoard() {
  return <div className="sys-board-row"><code>current, end</code><div>
    <div style={{ height: 240 }}><NavRail items={items} current="home" end={<NavRailLink label="Settings" icon={<Settings />} />} /></div>
  </div></div>
}
