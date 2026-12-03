import { Activity, Folder, House } from "lucide-react"
import { Sidebar } from "@/registry/wlkr/sidebar"

export default function SidebarDefault() {
  return <Sidebar title="Workspace" current="overview" groups={[{ id: "pages", items: [
    { id: "overview", label: "Overview", icon: <House />, href: "#" },
    { id: "projects", label: "Projects", icon: <Folder />, href: "#" },
    { id: "activity", label: "Activity", icon: <Activity />, href: "#" },
  ] }]} />
}
