import CommandMenuDialog from "@/components/examples/command-menu/dialog"
import { CommandMenu, type CommandMenuItem } from "@/registry/wlkr/command-menu"

const items: CommandMenuItem[] = [
  { id: "new", label: "New project", group: "Projects", shortcut: "⌘N" },
  { id: "open", label: "Open project", group: "Projects", shortcut: "⌘O" },
]
const sizes = ["xs", "sm", "default", "lg"] as const

/** The search field at every size, with and without its hint, and the dialog's trigger. */
export default function CommandMenuBoard() {
  return <>
    <div className="sys-board-row"><code>inline</code><div>
      {sizes.map(size => <CommandMenu key={size} variant="inline" size={size} items={items} label={`Search, ${size}`} placeholder="Search…" hotkey="j" />)}
    </div></div>
    <div className="sys-board-row"><code>no shortcut</code><div>
      <CommandMenu variant="inline" items={items} label="Search without a shortcut" placeholder="Search…" hotkey={false} />
    </div></div>
    <div className="sys-board-row"><code>dialog</code><div><CommandMenuDialog /></div></div>
  </>
}
