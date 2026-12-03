import { Folder, House, Inbox, Star } from "lucide-react"
import { Sidebar } from "@/registry/wlkr/sidebar"

/** Items with and without icons, counts, a current page and open and closed groups, for the System page. */
export default function SidebarBoard() {
  return <div className="sys-board-row"><code>states</code><div style={{ alignItems: "flex-start" }}>
    <Sidebar title="Workspace" current="overview" groups={[
      { id: "pages", items: [
        { id: "overview", label: "Overview", icon: <House /> },
        { id: "inbox", label: "Inbox", icon: <Inbox />, count: 4 },
        { id: "projects", label: "Projects with a very long name", icon: <Folder /> },
      ] },
      { id: "favorites", label: "Favorites", collapsible: true, items: [{ id: "plan", label: "Quarterly plan", icon: <Star /> }] },
      { id: "closed", label: "Closed group", collapsible: true, defaultOpen: false, items: [{ id: "old", label: "Old notes" }] },
      { id: "empty", label: "Empty group, not shown", items: [] },
      { id: "plain", label: "No icons", items: [{ id: "notes", label: "Research notes" }] },
    ]} />
  </div></div>
}
