import SeparatorHorizontal from "@/components/examples/separator/horizontal"
import SeparatorVertical from "@/components/examples/separator/vertical"
import SeparatorSemantic from "@/components/examples/separator/semantic"

export default function SeparatorBoard() {
  return <>
    <div className="sys-board-row"><code>horizontal</code><div><SeparatorHorizontal /></div></div>
    <div className="sys-board-row"><code>vertical</code><div><SeparatorVertical /></div></div>
    <div className="sys-board-row"><code>semantic</code><div><SeparatorSemantic /></div></div>
  </>
}
