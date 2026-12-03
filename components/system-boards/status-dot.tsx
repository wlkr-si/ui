import StatusDotOnly from "@/components/examples/status-dot/dot-only"
import { StatusDot } from "@/registry/wlkr/status-dot"

const statuses = [["live", "Live"], ["busy", "Busy"], ["warning", "Warning"], ["error", "Error"], ["idle", "Idle"]] as const

export default function StatusDotBoard() {
  return <>
    {(["md", "sm"] as const).map(size => <div key={size} className="sys-board-row"><code>{size}</code><div>
      {statuses.map(([status, word]) => <StatusDot key={status} status={status} size={size}>{word}</StatusDot>)}
    </div></div>)}
    <div className="sys-board-row"><code>square</code><div>
      {statuses.map(([status, word]) => <StatusDot key={status} status={status} shape="square">{word}</StatusDot>)}
    </div></div>
    <div className="sys-board-row"><code>dot only</code><div><StatusDotOnly /></div></div>
  </>
}
