import SkeletonBlock from "@/components/examples/skeleton/block"
import SkeletonText from "@/components/examples/skeleton/text"
import SkeletonCircle from "@/components/examples/skeleton/circle"
import SkeletonStatic from "@/components/examples/skeleton/static"

export default function SkeletonBoard() {
  return <>
    <div className="sys-board-row"><code>block</code><div><SkeletonBlock /></div></div>
    <div className="sys-board-row"><code>text</code><div><SkeletonText /></div></div>
    <div className="sys-board-row"><code>circle</code><div><SkeletonCircle /></div></div>
    <div className="sys-board-row"><code>static</code><div><SkeletonStatic /></div></div>
  </>
}
