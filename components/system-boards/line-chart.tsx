import LineChartComparison from "@/components/examples/line-chart/comparison"
import LineChartEightSeries from "@/components/examples/line-chart/eight-series"
import LineChartEmpty from "@/components/examples/line-chart/empty"
import LineChartGaps from "@/components/examples/line-chart/gaps"
import LineChartSingle from "@/components/examples/line-chart/single"

export default function LineChartBoard() {
  return <>
    <div className="sys-board-row"><code>single series</code><div className="min-w-0"><LineChartSingle /></div></div>
    <div className="sys-board-row"><code>multiple series</code><div className="min-w-0"><LineChartComparison /></div></div>
    <div className="sys-board-row"><code>eight series</code><div className="min-w-0"><LineChartEightSeries /></div></div>
    <div className="sys-board-row"><code>missing observations</code><div className="min-w-0"><LineChartGaps /></div></div>
    <div className="sys-board-row"><code>empty</code><div className="min-w-0"><LineChartEmpty /></div></div>
  </>
}
