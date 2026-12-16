import ToggleDefault from "@/components/examples/toggle/default"
import ToggleDisabled from "@/components/examples/toggle/disabled"
import ToggleOutline from "@/components/examples/toggle/outline"
import ToggleSizes from "@/components/examples/toggle/sizes"

export default function ToggleBoard() {
  return <>
    <div className="sys-board-row"><code>ghost</code><div><ToggleDefault /></div></div>
    <div className="sys-board-row"><code>outline</code><div><ToggleOutline /></div></div>
    <div className="sys-board-row"><code>sizes</code><div className="[&>*]:flex-wrap"><ToggleSizes /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><ToggleDisabled /></div></div>
  </>
}
