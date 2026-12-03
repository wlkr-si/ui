import { Shortcut } from "@/registry/wlkr/shortcut"

const shortcuts = [
  { label: "Search", keys: "mod+k" },
  { label: "Previous tab", keys: "left" },
  { label: "Next tab", keys: "right" },
  { label: "Close tab", keys: "delete" },
  { label: "Dismiss", keys: "escape" },
]

export function ShortcutList() {
  return <div className="grid gap-(--wlkr-space-2)">
    {shortcuts.map(shortcut => <div key={shortcut.label} className="flex items-center justify-between gap-(--wlkr-space-4)">
      <span>{shortcut.label}</span>
      <Shortcut keys={shortcut.keys} size="sm" />
    </div>)}
  </div>
}
