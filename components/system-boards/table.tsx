import TableDefault from "@/components/examples/table/default"
import TableTotals from "@/components/examples/table/totals"
import TableOverflow from "@/components/examples/table/overflow"

export default function TableBoard() {
  return <>
    <div className="sys-board-row"><code>records</code><div><TableDefault /></div></div>
    <div className="sys-board-row"><code>totals</code><div><TableTotals /></div></div>
    <div className="sys-board-row"><code>scrolling</code><div className="min-w-0"><TableOverflow /></div></div>
  </>
}
