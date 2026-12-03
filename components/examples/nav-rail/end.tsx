import { CircleHelp, House, Settings, Users } from "lucide-react"
import { NavRail, NavRailLink } from "@/registry/wlkr/nav-rail"

export default function NavRailEnd() {
  return <div style={{ height: 260 }}>
    <NavRail
      current="home"
      items={[
        { id: "home", label: "Home", icon: <House />, href: "#" },
        { id: "directory", label: "Directory", icon: <Users />, href: "#" },
      ]}
      end={<>
        <NavRailLink label="Help" icon={<CircleHelp />} href="#" />
        <NavRailLink label="Settings" icon={<Settings />} href="#" />
      </>}
    />
  </div>
}
