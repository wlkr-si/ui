"use client"

import { useState } from "react"
import { Files, Inbox, LayoutGrid } from "lucide-react"
import { Tabs, type TabItem } from "@/registry/wlkr/tabs"

const views: TabItem[] = [
  { value: "overview", label: "Overview", icon: <LayoutGrid />, panel: <p>12 active projects</p> },
  { value: "inbox", label: "Inbox", icon: <Inbox />, closable: true, panel: <p>3 unread messages</p> },
  { value: "projects", label: "Active projects", icon: <Files />, closable: true, panel: <p>Dashboard redesign</p> },
  { value: "research", label: "Research notes", closable: true, panel: <p>Interview with Alex</p> },
  { value: "releases", label: "Release history", closable: true, panel: <p>Version 0.29.0</p> },
]

export default function TabsViews() {
  const [items, setItems] = useState(views)
  const [value, setValue] = useState("inbox")

  return <Tabs
    aria-label="Open views"
    className="w-full"
    variant="views"
    items={items}
    value={value}
    onValueChange={setValue}
    onClose={closed => setItems(current => current.filter(item => item.value !== closed))}
  />
}
