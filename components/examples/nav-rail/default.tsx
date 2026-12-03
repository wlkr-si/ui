import { BarChart3, House, Users } from "lucide-react"
import { NavRail } from "@/registry/wlkr/nav-rail"

export default function NavRailDefault() {
  return <div style={{ height: 200 }}>
    <NavRail current="home" items={[
      { id: "home", label: "Home", icon: <House />, href: "#" },
      { id: "directory", label: "Directory", icon: <Users />, href: "#" },
      { id: "insights", label: "Insights", icon: <BarChart3 />, href: "#" },
    ]} />
  </div>
}
