"use client"

import { House, Inbox, LayoutGrid, Settings } from "lucide-react"
import { AppHeader } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Card, CardContent } from "@/registry/wlkr/card"
import { Sidebar } from "@/registry/wlkr/sidebar"

export default function AppShellCollapsible() {
  return <AppShell
    collapsible
    mainAs="div"
    style={{ height: 420 }}
    header={<AppHeader home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }} />}
    sidebar={<Sidebar title="Workspace" current="overview" groups={[{ id: "pages", items: [
      { id: "overview", label: "Overview", icon: <House />, href: "#" },
      { id: "inbox", label: "Inbox", icon: <Inbox />, href: "#", count: 4 },
      { id: "settings", label: "Settings", icon: <Settings />, href: "#" },
    ] }]} />}
  >
    <Card><CardContent>Use the button beside the name to hide and show the sidebar</CardContent></Card>
  </AppShell>
}
