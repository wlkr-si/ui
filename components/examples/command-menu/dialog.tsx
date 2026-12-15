"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

const items: CommandMenuItem[] = [
  { id: "new", label: "New project", group: "Projects", shortcut: "⌘N", keywords: ["create", "add"] },
  { id: "open", label: "Open project", group: "Projects", shortcut: "⌘O", keywords: ["switch"] },
  { id: "deploy", label: "Deploy to production", group: "Projects", keywords: ["ship", "release"] },
  { id: "theme", label: "Toggle theme", group: "Settings", keywords: ["dark", "light"] },
  { id: "team", label: "Invite a teammate", group: "Settings" },
]

export default function CommandMenuDialog() {
  const [open, setOpen] = React.useState(false)
  return <>
    <Button variant="secondary" onClick={() => setOpen(true)}>Open commands</Button>
    <CommandMenu items={items} open={open} onOpenChange={setOpen} hotkey={false} />
  </>
}
