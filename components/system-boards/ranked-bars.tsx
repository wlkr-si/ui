import RankedBarsCounts from "@/components/examples/ranked-bars/counts"
import RankedBarsEmpty from "@/components/examples/ranked-bars/empty"
import RankedBarsPercentage from "@/components/examples/ranked-bars/percentage"

export default function RankedBarsBoard() {
  return <>
    <div className="sys-board-row"><code>shared maximum</code><div className="min-w-0"><RankedBarsPercentage /></div></div>
    <div className="sys-board-row"><code>relative counts</code><div className="min-w-0"><RankedBarsCounts /></div></div>
    <div className="sys-board-row"><code>empty</code><div><RankedBarsEmpty /></div></div>
  </>
}
