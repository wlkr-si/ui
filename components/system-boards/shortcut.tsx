import ShortcutDisabled from "@/components/examples/shortcut/disabled"
import ShortcutTrigger from "@/components/examples/shortcut/trigger"
import { Shortcut } from "@/registry/wlkr/shortcut"

const sizes = ["sm", "md"] as const

export default function ShortcutBoard() {
  return <>
    {sizes.map(size => <div key={size} className="sys-board-row"><code>{size}</code><div>
      <Shortcut keys="mod+k" size={size} />
      <Shortcut keys="ctrl+shift+p" size={size} />
      <Shortcut keys="shift+?" size={size} />
      <Shortcut keys="escape" size={size} />
    </div></div>)}
    <div className="sys-board-row"><code>in a button</code><div><ShortcutTrigger /><ShortcutDisabled /></div></div>
  </>
}
