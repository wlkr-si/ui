import DataListDefault from "@/components/examples/data-list/default"
import DataListDividers from "@/components/examples/data-list/dividers"
import DataListSmall from "@/components/examples/data-list/small"
import DataListVertical from "@/components/examples/data-list/vertical"

export default function DataListBoard() {
  return <>
    <div className="sys-board-row"><code>horizontal</code><div><DataListDefault /></div></div>
    <div className="sys-board-row"><code>dividers</code><div><DataListDividers /></div></div>
    <div className="sys-board-row"><code>vertical</code><div><DataListVertical /></div></div>
    <div className="sys-board-row"><code>sm</code><div><DataListSmall /></div></div>
  </>
}
