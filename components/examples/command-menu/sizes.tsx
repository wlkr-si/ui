import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

const items: CommandMenuItem[] = [
  { id: "new", label: "New project", group: "Projects", shortcut: "⌘N", keywords: ["create", "add"] },
  { id: "open", label: "Open project", group: "Projects", shortcut: "⌘O", keywords: ["switch"] },
  { id: "deploy", label: "Deploy to production", group: "Projects", keywords: ["ship", "release"] },
  { id: "theme", label: "Toggle theme", group: "Settings", keywords: ["dark", "light"] },
  { id: "team", label: "Invite a teammate", group: "Settings" },
]

const sizes = ["xs", "sm", "default", "lg"] as const

export default function CommandMenuSizes() {
  return <div className="flex flex-col gap-[var(--wlkr-space-3)] pb-[calc(var(--wlkr-space-20)*2)]">
    {sizes.map(size => <CommandMenu key={size} variant="inline" size={size} items={items} label={`Search, ${size}`} placeholder="Search…" hotkey={false} />)}
  </div>
}
