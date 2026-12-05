import { NumberInputDemo } from "@/components/demos/number-input-demo"
import Affixes from "@/components/examples/number-input/affixes"
import Sizes from "@/components/examples/number-input/sizes"
import States from "@/components/examples/number-input/states"

export default function NumberInputBoard() {
  return <>
    <div className="sys-board-row"><code>controlled</code><div><NumberInputDemo /></div></div>
    <div className="sys-board-row"><code>size</code><div><Sizes /></div></div>
    <div className="sys-board-row"><code>prefix / suffix</code><div><Affixes /></div></div>
    <div className="sys-board-row"><code>disabled / aria-invalid</code><div><States /></div></div>
  </>
}
