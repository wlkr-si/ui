import { ChartLegendDemo } from "@/components/demos/chart-legend-demo"
import ChartLegendWithPlot from "@/components/examples/chart-legend/with-plot"

export default function ChartLegendBoard() {
  return <>
    <div className="sys-board-row"><code>series key</code><div><ChartLegendDemo /></div></div>
    <div className="sys-board-row"><code>coordinated plot</code><div className="min-w-0"><ChartLegendWithPlot /></div></div>
  </>
}
