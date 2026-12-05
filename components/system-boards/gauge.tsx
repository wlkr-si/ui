import GaugeRange from "@/components/examples/gauge/range"
import GaugeSizes from "@/components/examples/gauge/sizes"
import GaugeTones from "@/components/examples/gauge/tones"

export default function GaugeBoard() {
  return <>
    <div className="sys-board-row"><code>sizes</code><div><GaugeSizes /></div></div>
    <div className="sys-board-row"><code>tones</code><div><GaugeTones /></div></div>
    <div className="sys-board-row"><code>custom range</code><div><GaugeRange /></div></div>
  </>
}
