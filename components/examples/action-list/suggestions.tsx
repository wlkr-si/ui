"use client"

import { useState } from "react"
import { ListTodo, Sparkles } from "lucide-react"
import { ActionList } from "@/registry/wlkr/action-list"
import { Input } from "@/registry/wlkr/input"

export default function ActionListSuggestions() {
  const [draft, setDraft] = useState("")

  return <div className="grid w-full gap-[var(--wlkr-space-2)]" style={{ maxInlineSize: 320 }}>
    <Input aria-label="Question draft" placeholder="Draft a question…" value={draft} onChange={event => setDraft(event.target.value)} />
    <ActionList aria-label="Suggestions" items={[
      { id: "summarize", icon: <Sparkles />, label: "Summarize this page", onSelect: () => setDraft("Summarize this page") },
      { id: "tasks", icon: <ListTodo />, label: "List open tasks", onSelect: () => setDraft("List open tasks") },
    ]} />
  </div>
}
