import { DropzoneDemo } from "@/components/demos/dropzone-demo"
import Basic from "@/components/examples/dropzone/basic"
import Disabled from "@/components/examples/dropzone/disabled"
import Limits from "@/components/examples/dropzone/limits"

export default function DropzoneBoard() {
  return <>
    <div className="sys-board-row"><code>multiple</code><div><DropzoneDemo /></div></div>
    <div className="sys-board-row"><code>single</code><div><Basic /></div></div>
    <div className="sys-board-row"><code>accept / maxSize</code><div><Limits /></div></div>
    <div className="sys-board-row"><code>disabled</code><div><Disabled /></div></div>
  </>
}
