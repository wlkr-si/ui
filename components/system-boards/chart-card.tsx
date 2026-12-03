import { ChartCardDemo } from "@/components/demos/chart-card-demo"
import ChartCardWithAction from "@/components/examples/chart-card/with-action"

export default function ChartCardBoard() {
  return <>
    <div className="sys-board-row"><code>legend and footnote</code><div className="min-w-0"><ChartCardDemo /></div></div>
    <div className="sys-board-row"><code>title action</code><div className="min-w-0"><ChartCardWithAction /></div></div>
  </>
}
