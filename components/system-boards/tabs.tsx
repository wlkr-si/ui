import TabsDefault from "@/components/examples/tabs/default"
import TabsViews from "@/components/examples/tabs/views"
import TabsSizes from "@/components/examples/tabs/sizes"
import TabsDisabled from "@/components/examples/tabs/disabled"

export default function TabsBoard() {
  return <>
    <div className="sys-board-row"><code>page tabs</code><div><TabsDefault /></div></div>
    <div className="sys-board-row"><code>open views</code><div><TabsViews /></div></div>
    <div className="sys-board-row"><code>control sizes</code><div><TabsSizes /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><TabsDisabled /></div></div>
  </>
}
