import BadgeCount from "@/components/examples/badge/count"
import BadgeStatus from "@/components/examples/badge/status"
import BadgeDot from "@/components/examples/badge/dot"

export default function BadgeBoard() {
  return <>
    <div className="sys-board-row"><code>count</code><div><BadgeCount /></div></div>
    <div className="sys-board-row"><code>status</code><div><BadgeStatus /></div></div>
    <div className="sys-board-row"><code>dot</code><div><BadgeDot /></div></div>
  </>
}
