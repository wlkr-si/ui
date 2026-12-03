import { ActionListDemo } from "@/components/demos/action-list-demo"
import ActionListDisabled from "@/components/examples/action-list/disabled"

export default function ActionListBoard() {
  return <>
    <div className="sys-board-row"><code>suggestions</code><div><ActionListDemo /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><ActionListDisabled /></div></div>
  </>
}
