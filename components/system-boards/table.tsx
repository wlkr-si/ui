import TableDefault from "@/components/examples/table/default"
import TableTotals from "@/components/examples/table/totals"
import TableOverflow from "@/components/examples/table/overflow"
import { Table, TableBody, TableEmpty, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"

export default function TableBoard() {
  return <>
    <div className="sys-board-row"><code>records</code><div><TableDefault /></div></div>
    <div className="sys-board-row"><code>totals</code><div><TableTotals /></div></div>
    <div className="sys-board-row"><code>scrolling</code><div className="min-w-0"><TableOverflow /></div></div>
    <div className="sys-board-row"><code>empty</code><div>
      <Table aria-label="Empty records">
        <TableHeader><TableRow><TableHead>Name</TableHead><TableHead numeric>Value</TableHead></TableRow></TableHeader>
        <TableBody><TableEmpty colSpan={2}>No items</TableEmpty></TableBody>
      </Table>
    </div></div>
  </>
}
