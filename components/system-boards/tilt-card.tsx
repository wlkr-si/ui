import TiltCardDefault from "@/components/examples/tilt-card/default"
import TiltCardNoGlare from "@/components/examples/tilt-card/no-glare"
import TiltCardStrong from "@/components/examples/tilt-card/strong"

export default function TiltCardBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><TiltCardDefault /></div></div>
    <div className="sys-board-row"><code>max 16</code><div><TiltCardStrong /></div></div>
    <div className="sys-board-row"><code>no glare</code><div><TiltCardNoGlare /></div></div>
  </>
}
