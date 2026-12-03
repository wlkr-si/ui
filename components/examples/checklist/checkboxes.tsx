"use client"

import { useState } from "react"
import { Checklist } from "@/registry/wlkr/checklist"

export default function ChecklistCheckboxes() {
  const [checked, setChecked] = useState(false)

  return <div className="w-full" style={{ maxInlineSize: 320 }}>
    <Checklist items={[
      { id: "project", label: "Create your first project", done: true },
      { id: "review", label: "Review your project", done: checked, onCheckedChange: setChecked },
    ]} />
  </div>
}
