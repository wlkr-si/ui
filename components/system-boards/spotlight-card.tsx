import { SpotlightCardDemo } from "@/components/demos/spotlight-card-demo"
import SpotlightCardGrid from "@/components/examples/spotlight-card/grid"
import SpotlightCardTones from "@/components/examples/spotlight-card/tones"

export default function SpotlightCardBoard() {
  return <>
    <div className="sys-board-row"><code>default</code><div><SpotlightCardDemo /></div></div>
    <div className="sys-board-row"><code>tone</code><div><SpotlightCardTones /></div></div>
    <div className="sys-board-row"><code>grid</code><div><SpotlightCardGrid /></div></div>
  </>
}
