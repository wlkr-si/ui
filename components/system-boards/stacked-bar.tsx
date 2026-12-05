import StackedBarOnly from "@/components/examples/stacked-bar/bar-only"
import StackedBarDefault from "@/components/examples/stacked-bar/default"
import StackedBarTotal from "@/components/examples/stacked-bar/total"

export default function StackedBarBoard() {
  return <>
    <div className="sys-board-row"><code>breakdown</code><div><StackedBarDefault /></div></div>
    <div className="sys-board-row"><code>against a total</code><div><StackedBarTotal /></div></div>
    <div className="sys-board-row"><code>bar only</code><div><StackedBarOnly /></div></div>
  </>
}
