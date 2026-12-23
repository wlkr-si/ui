import { BarChartDemo } from "@/components/demos/bar-chart-demo"
import Dense from "@/components/examples/bar-chart/dense"
import Grouped from "@/components/examples/bar-chart/grouped"
import Identity from "@/components/examples/bar-chart/identity"
import Sideways from "@/components/examples/bar-chart/sideways"
import { BarChart } from "@/registry/wlkr/bar-chart"

const tickets = [
  { name: "Opened", values: [184, 212] },
  { name: "Resolved", values: [171, 205] },
]

export default function BarChartBoard() {
  return <>
    <div className="sys-board-row"><code>single</code><div><BarChartDemo /></div></div>
    <div className="sys-board-row"><code>grouped</code><div><Grouped /></div></div>
    <div className="sys-board-row"><code>dense</code><div><Dense /></div></div>
    <div className="sys-board-row"><code>sideways</code><div><Sideways /></div></div>
    <div className="sys-board-row"><code>sideways grouped</code><div><BarChart label="Support tickets by quarter" orientation="horizontal" labels={["Q1", "Q2"]} series={tickets} /></div></div>
    <div className="sys-board-row"><code>with a legend</code><div className="min-w-0"><Identity /></div></div>
  </>
}
