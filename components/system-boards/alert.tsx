import AlertAction from "@/components/examples/alert/action"
import AlertDismissible from "@/components/examples/alert/dismissible"
import AlertTitleOnly from "@/components/examples/alert/title-only"
import AlertTones from "@/components/examples/alert/tones"

export default function AlertBoard() {
  return <>
    <div className="sys-board-row"><code>tone</code><div><AlertTones /></div></div>
    <div className="sys-board-row"><code>title only</code><div><AlertTitleOnly /></div></div>
    <div className="sys-board-row"><code>action</code><div><AlertAction /></div></div>
    <div className="sys-board-row"><code>onDismiss</code><div><AlertDismissible /></div></div>
  </>
}
