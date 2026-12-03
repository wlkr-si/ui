import StatChart from "@/components/examples/stat/chart"
import StatDefault from "@/components/examples/stat/default"
import StatsGrid from "@/components/examples/stat/grid"
import StatTrends from "@/components/examples/stat/trend"
import StatTrendAndChart from "@/components/examples/stat/trend-and-chart"
import StatWithNote from "@/components/examples/stat/with-note"

export default function StatBoard() {
  return <>
    <div className="sys-board-row"><code>single metric</code><div><StatDefault /></div></div>
    <div className="sys-board-row"><code>with a note</code><div><StatWithNote /></div></div>
    <div className="sys-board-row"><code>grid</code><div><StatsGrid /></div></div>
    <div className="sys-board-row"><code>trend</code><div><StatTrends /></div></div>
    <div className="sys-board-row"><code>chart</code><div><StatChart /></div></div>
    <div className="sys-board-row"><code>trend and chart</code><div><StatTrendAndChart /></div></div>
  </>
}
