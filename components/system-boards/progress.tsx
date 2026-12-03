import { ProgressDemo } from "@/components/demos/progress-demo"
import ProgressDeterminate from "@/components/examples/progress/determinate"
import ProgressSizes from "@/components/examples/progress/sizes"

export default function ProgressBoard() {
  return <>
    <div className="sys-board-row"><code>determinate and indeterminate</code><div><ProgressDemo /></div></div>
    <div className="sys-board-row"><code>start to complete</code><div><ProgressDeterminate /></div></div>
    <div className="sys-board-row"><code>sizes</code><div><ProgressSizes /></div></div>
  </>
}
