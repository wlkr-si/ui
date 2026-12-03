"use client"

import { useState } from "react"
import { BarChart3, House, Settings, Users } from "lucide-react"
import { NavRail, NavRailLink } from "@/registry/wlkr/nav-rail"

const items = [
  { id: "home", label: "Home", icon: <House /> },
  { id: "directory", label: "Directory", icon: <Users /> },
  { id: "insights", label: "Insights", icon: <BarChart3 /> },
]

export function NavRailDemo() {
  const [current, setCurrent] = useState("home")
  return <div className="flex h-72 justify-center">
    <NavRail items={items} current={current} onSelect={setCurrent} end={<NavRailLink label="Settings" icon={<Settings />} current={current === "settings"} onClick={() => setCurrent("settings")} />} />
  </div>
}
