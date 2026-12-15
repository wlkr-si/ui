"use client"

import * as React from "react"
import { Wand } from "lucide-react"
import { ActionList } from "@/registry/wlkr/action-list"
import { Avatar, AvatarGroup } from "@/registry/wlkr/avatar"
import { Button } from "@/registry/wlkr/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Checklist } from "@/registry/wlkr/checklist"
import { Input } from "@/registry/wlkr/input"
import { SidePanel } from "@/registry/wlkr/side-panel"
import type { DashboardData } from "./data"

type PanelData = Pick<DashboardData, "setupTasks" | "suggestions" | "team">

export function ContextPanel({ data, draftRef, onViewTeam }: { data: PanelData; draftRef: React.Ref<HTMLInputElement>; onViewTeam: () => void }) {
  const { setupTasks, suggestions, team } = data
  const [tasks, setTasks] = React.useState(setupTasks)
  const [draft, setDraft] = React.useState("")

  return <SidePanel>
    <Card tint>
      <CardHeader><CardTitle as="h2">Get started</CardTitle></CardHeader>
      <CardContent>
        <Checklist progressLabel="Setup tasks" items={tasks.map(task => ({
          ...task,
          onCheckedChange: (done: boolean) => setTasks(list => list.map(item => item.id === task.id ? { ...item, done } : item)),
        }))} />
      </CardContent>
    </Card>
    <Card tint>
      <CardHeader><CardTitle as="h2">Assistant</CardTitle></CardHeader>
      <CardContent className="grid gap-(--wlkr-space-3)">
        <Input ref={draftRef} aria-label="Question for the assistant" placeholder="Draft a question…" enterKeyHint="send" clearable value={draft} onChange={event => setDraft(event.target.value)} />
        <ActionList aria-label="Suggestions" items={suggestions.map(suggestion => ({
          ...suggestion,
          icon: <Wand />,
          onSelect: () => setDraft(suggestion.label),
        }))} />
      </CardContent>
    </Card>
    <Card tint>
      <CardHeader><CardTitle as="h2">Workspace team</CardTitle></CardHeader>
      <CardContent className="grid gap-(--wlkr-space-3)">
        <AvatarGroup aria-label="Team members" max={6}>
          {team.map(name => <Avatar key={name} name={name} size="sm" />)}
        </AvatarGroup>
        <Button onClick={onViewTeam}>View members</Button>
      </CardContent>
    </Card>
  </SidePanel>
}
