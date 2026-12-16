"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Checklist } from "@/registry/wlkr/checklist"

const styles = stylex.create({ demo: { maxWidth: 320 } })

const tasks = [
  { id: "profile", label: "Create your profile", done: true },
  { id: "invite", label: "Invite a teammate", done: true },
  { id: "integration", label: "Connect an integration", done: false },
  { id: "workspace", label: "Customize your workspace", done: false },
  { id: "project", label: "Create your first project", done: false },
]

export function ChecklistDemo() {
  const [items, setItems] = useState(tasks)

  return <Card className="w-full" xstyle={styles.demo}>
    <CardHeader><CardTitle>Get started</CardTitle></CardHeader>
    <CardContent>
      <Checklist progressLabel="Setup tasks" items={items.map(item => ({
        ...item,
        onCheckedChange: done => setItems(current => current.map(task => task.id === item.id ? { ...task, done } : task)),
      }))} />
    </CardContent>
  </Card>
}
