import { Star, Users } from "lucide-react"
import { Sidebar } from "@/registry/wlkr/sidebar"

export default function SidebarGroups() {
  return <Sidebar title="Directory" groups={[
    { id: "people", label: "People", items: [
      { id: "members", label: "Members", icon: <Users />, href: "#" },
      { id: "guests", label: "Guests", icon: <Users />, href: "#" },
    ] },
    { id: "favorites", label: "Favorites", collapsible: true, items: [
      { id: "design", label: "Design team", icon: <Star />, href: "#" },
    ] },
    { id: "archived", label: "Archived", collapsible: true, defaultOpen: false, items: [
      { id: "former", label: "Former members", icon: <Users />, href: "#" },
    ] },
  ]} />
}
