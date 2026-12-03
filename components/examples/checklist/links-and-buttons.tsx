"use client"

import { useState } from "react"
import { Checklist } from "@/registry/wlkr/checklist"

export default function ChecklistLinksAndButtons() {
  const [done, setDone] = useState(false)

  return <div className="w-full" style={{ maxInlineSize: 320 }}>
    <Checklist items={[
      { id: "profile", label: "Create your profile", done: true },
      { id: "review", label: "Review progress", done: false, href: "/components/progress" },
      { id: "setup", label: done ? "Reset setup confirmation" : "Confirm setup", done, onClick: () => setDone(current => !current) },
    ]} />
  </div>
}
