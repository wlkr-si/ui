import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

const items: CommandMenuItem[] = [
  { id: "new", label: "New project", group: "Projects", shortcut: "⌘N", keywords: ["create", "add"] },
  { id: "open", label: "Open project", group: "Projects", shortcut: "⌘O", keywords: ["switch"] },
  { id: "deploy", label: "Deploy to production", group: "Projects", keywords: ["ship", "release"] },
  { id: "theme", label: "Toggle theme", group: "Settings", keywords: ["dark", "light"] },
  { id: "team", label: "Invite a teammate", group: "Settings" },
]

export default function CommandMenuInline() {
  // The padding leaves room for the results inside a clipped frame.
  return <div className="flex justify-center pb-[calc(var(--wlkr-space-20)*3)]">
    <CommandMenu variant="inline" items={items} label="Search workspace" placeholder="Search workspace…" hotkey="j" />
  </div>
}
