import { DonutChartDemo } from "@/components/demos/donut-chart-demo"
import Compact from "@/components/examples/donut-chart/compact"
import Thickness from "@/components/examples/donut-chart/thickness"

export default function DonutChartBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><DonutChartDemo /></div></div>
    <div className="sys-board-row"><code>compact</code><div><Compact /></div></div>
    <div className="sys-board-row"><code>thin ring</code><div><Thickness /></div></div>
  </>
}
