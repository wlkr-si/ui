"use client"

import { useState } from "react"
import { Activity, Folder, House, Inbox, Star } from "lucide-react"
import { Sidebar, type SidebarGroup } from "@/registry/wlkr/sidebar"

const groups: SidebarGroup[] = [
  { id: "pages", items: [
    { id: "overview", label: "Overview", icon: <House /> },
    { id: "inbox", label: "Inbox", icon: <Inbox />, count: 4 },
    { id: "projects", label: "Projects", icon: <Folder /> },
    { id: "activity", label: "Activity", icon: <Activity /> },
  ] },
  { id: "favorites", label: "Favorites", collapsible: true, items: [
    { id: "plan", label: "Quarterly plan", icon: <Star /> },
    { id: "priorities", label: "Priority list", icon: <Star /> },
  ] },
]

export function SidebarDemo() {
  const [current, setCurrent] = useState("overview")
  return <div className="flex h-96 justify-center">
    <Sidebar title="Workspace" groups={groups} current={current} onSelect={setCurrent} />
  </div>
}
