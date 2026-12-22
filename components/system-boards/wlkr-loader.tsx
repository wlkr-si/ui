import WlkrLoaderBesideText from "@/components/examples/wlkr-loader/beside-text"
import { WlkrLoader } from "@/registry/wlkr/wlkr-loader"

export default function WlkrLoaderBoard() {
  return <>
    <div className="sys-board-row"><code>size</code><div>{[16, 24, 48, 96].map(size => <WlkrLoader key={size} size={size} decorative />)}</div></div>
    <div className="sys-board-row"><code>paused</code><div><WlkrLoader paused decorative /></div></div>
    <div className="sys-board-row"><code>beside text</code><div><WlkrLoaderBesideText /></div></div>
  </>
}
