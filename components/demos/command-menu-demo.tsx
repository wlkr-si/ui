"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

export function CommandMenuDemo() {
  const [open, setOpen] = React.useState(false)
  const [last, setLast] = React.useState("")

  const items = React.useMemo<CommandMenuItem[]>(() => {
    const make = (id: string, label: string, group: string, shortcut?: string, keywords?: string[]): CommandMenuItem => ({
      id, label, group, shortcut, keywords, onSelect: () => setLast(label),
    })
    return [
      make("new", "New project", "Projects", "⌘N", ["create", "add"]),
      make("open", "Open project", "Projects", "⌘O", ["switch"]),
      make("deploy", "Deploy to production", "Projects", "⌘⇧D", ["ship", "release"]),
      make("logs", "View build logs", "Projects", undefined, ["output", "errors"]),
      make("theme", "Toggle theme", "System", "⌘J", ["dark", "light"]),
      make("settings", "Open settings", "System", "⌘,", ["preferences"]),
      make("docs", "Search docs", "System", "?", ["help"]),
      make("signout", "Sign out", "System", undefined, ["logout"]),
    ]
  }, [])

  return <div className="flex min-h-[calc(var(--wlkr-space-20)*5)] w-full flex-col items-center gap-[var(--wlkr-space-3)]">
    <CommandMenu variant="inline" items={items} label="Search commands" placeholder="Search commands…" hotkey={false} />
    <Button variant="secondary" onClick={() => setOpen(true)}>Open menu</Button>
    <p className="min-h-[var(--wlkr-space-5)] text-[length:var(--wlkr-text-xs)] text-[var(--wlkr-content-secondary)]" aria-live="polite">{last}</p>
    <CommandMenu items={items} open={open} onOpenChange={setOpen} hotkey={false} placeholder="Search commands" />
  </div>
}
