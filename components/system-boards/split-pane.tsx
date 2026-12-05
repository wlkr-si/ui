import { SplitPaneDemo } from "@/components/demos/split-pane-demo"
import SplitPaneNested from "@/components/examples/split-pane/nested"
import SplitPaneVertical from "@/components/examples/split-pane/vertical"

export default function SplitPaneBoard() {
  return <>
    <div className="sys-board-row"><code>horizontal</code><div><SplitPaneDemo /></div></div>
    <div className="sys-board-row"><code>vertical</code><div><SplitPaneVertical /></div></div>
    <div className="sys-board-row"><code>nested</code><div><SplitPaneNested /></div></div>
  </>
}
