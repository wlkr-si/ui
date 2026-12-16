"use client"

import { useRef, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Sparkles } from "lucide-react"
import { ActionList } from "@/registry/wlkr/action-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Input } from "@/registry/wlkr/input"

const styles = stylex.create({ demo: { maxWidth: 320 } })

const suggestions = [
  { id: "summarize", label: "Summarize this page" },
  { id: "explain", label: "Explain this chart" },
  { id: "tasks", label: "List open tasks" },
]

export function ActionListDemo() {
  const [draft, setDraft] = useState("")
  const draftInput = useRef<HTMLInputElement>(null)

  return <Card className="w-full" xstyle={styles.demo}>
    <CardHeader><CardTitle>Assistant</CardTitle></CardHeader>
    <CardContent className="grid gap-[var(--wlkr-space-2)]">
      <Input ref={draftInput} aria-label="Question draft" placeholder="Draft a question…" value={draft} onChange={event => setDraft(event.target.value)} />
      <ActionList aria-label="Suggestions" items={suggestions.map(item => ({
        ...item,
        icon: <Sparkles />,
        onSelect: () => {
          setDraft(item.label)
          draftInput.current?.focus()
        },
      }))} />
    </CardContent>
  </Card>
}
