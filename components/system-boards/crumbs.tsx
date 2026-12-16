import CrumbsCollapsed from "@/components/examples/crumbs/collapsed"
import CrumbsDefault from "@/components/examples/crumbs/default"
import CrumbsPlain from "@/components/examples/crumbs/plain"
import CrumbsTruncate from "@/components/examples/crumbs/truncate"

/** The trail with its caret, collapsed, plain and on one line, for the System page. */
export default function CrumbsBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><CrumbsDefault /></div></div>
    <div className="sys-board-row"><code>collapsed</code><div><CrumbsCollapsed /></div></div>
    <div className="sys-board-row"><code>plain</code><div><CrumbsPlain /></div></div>
    <div className="sys-board-row"><code>truncate</code><div><CrumbsTruncate /></div></div>
  </>
}
