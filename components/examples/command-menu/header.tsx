import { Bell } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

const items: CommandMenuItem[] = [
  { id: "new", label: "New project", group: "Projects", shortcut: "⌘N", keywords: ["create", "add"] },
  { id: "open", label: "Open project", group: "Projects", shortcut: "⌘O", keywords: ["switch"] },
  { id: "deploy", label: "Deploy to production", group: "Projects", keywords: ["ship", "release"] },
  { id: "theme", label: "Toggle theme", group: "Settings", keywords: ["dark", "light"] },
  { id: "team", label: "Invite a teammate", group: "Settings" },
]

export default function CommandMenuHeader() {
  return <div className="w-full px-[var(--wlkr-space-4)] pb-[calc(var(--wlkr-space-20)*3)] pt-[var(--wlkr-space-4)]"><header className="flex w-full items-center justify-between gap-[var(--wlkr-space-3)] border-b border-[var(--wlkr-border-default)] pb-[var(--wlkr-space-3)]">
    <strong className="text-[length:var(--wlkr-text-md)] font-[number:var(--wlkr-weight-semibold)]">Studio</strong>
    <CommandMenu variant="inline" size="sm" items={items} label="Search studio" placeholder="Search…" hotkey={false} />
    <Button variant="ghost" size="icon-sm" aria-label="Notifications"><Bell aria-hidden="true" /></Button>
  </header></div>
}
