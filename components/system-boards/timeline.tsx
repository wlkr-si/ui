import { TimelineDemo } from "@/components/demos/timeline-demo"
import TimelineBasic from "@/components/examples/timeline/basic"
import TimelineCurrent from "@/components/examples/timeline/current"
import TimelineIcons from "@/components/examples/timeline/icons"
import TimelineSizes from "@/components/examples/timeline/sizes"

export default function TimelineBoard() {
  return <>
    <div className="sys-board-row"><code>demo</code><div><TimelineDemo /></div></div>
    <div className="sys-board-row"><code>dots</code><div><TimelineBasic /></div></div>
    <div className="sys-board-row"><code>icons + tones</code><div><TimelineIcons /></div></div>
    <div className="sys-board-row"><code>current</code><div><TimelineCurrent /></div></div>
    <div className="sys-board-row"><code>sizes</code><div><TimelineSizes /></div></div>
  </>
}
