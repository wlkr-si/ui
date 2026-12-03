import { Shortcut } from "@/registry/wlkr/shortcut"

export default function ShortcutCombinations() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-4)]">
    <Shortcut keys="shift+?" />
    <Shortcut keys="ctrl+shift+p" />
    <Shortcut keys="up" />
    <Shortcut keys="escape" />
  </div>
}
