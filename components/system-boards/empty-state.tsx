import EmptyStateBasic from "@/components/examples/empty-state/basic"
import EmptyStateBordered from "@/components/examples/empty-state/bordered"
import EmptyStateNoResults from "@/components/examples/empty-state/no-results"
import EmptyStateSizes from "@/components/examples/empty-state/sizes"

export default function EmptyStateBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><EmptyStateBasic /></div></div>
    <div className="sys-board-row"><code>bordered</code><div><EmptyStateBordered /></div></div>
    <div className="sys-board-row"><code>size</code><div><EmptyStateSizes /></div></div>
    <div className="sys-board-row"><code>no results</code><div><EmptyStateNoResults /></div></div>
  </>
}
