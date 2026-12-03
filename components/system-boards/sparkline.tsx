import SparklineFill from "@/components/examples/sparkline/fill"
import SparklineScrub from "@/components/examples/sparkline/scrub"
import SparklineSizes from "@/components/examples/sparkline/sizes"

export default function SparklineBoard() {
  return <>
    <div className="sys-board-row"><code>sizes</code><div><SparklineSizes /></div></div>
    <div className="sys-board-row"><code>fill</code><div><SparklineFill /></div></div>
    <div className="sys-board-row"><code>scrub</code><div><SparklineScrub /></div></div>
  </>
}
