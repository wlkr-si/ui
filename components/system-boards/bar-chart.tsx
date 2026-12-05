import { BarChartDemo } from "@/components/demos/bar-chart-demo"
import Dense from "@/components/examples/bar-chart/dense"
import Grouped from "@/components/examples/bar-chart/grouped"

export default function BarChartBoard() {
  return <>
    <div className="sys-board-row"><code>single</code><div><BarChartDemo /></div></div>
    <div className="sys-board-row"><code>grouped</code><div><Grouped /></div></div>
    <div className="sys-board-row"><code>dense</code><div><Dense /></div></div>
  </>
}
