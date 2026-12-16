import { Keyboard } from "lucide-react"
import { StatusBar, StatusBarLink } from "@/registry/wlkr/status-bar"
import { StatusDot } from "@/registry/wlkr/status-dot"

/** Status, links, an open link and the narrow layout, where the status truncates and the links scroll, for the System page. */
export default function StatusBarBoard() {
  return <>
    <div className="sys-board-row"><code>full</code><div>
      <StatusBar status={<StatusDot status="live" size="sm" truncate>All systems normal</StatusDot>} meta="v1.0">
        <StatusBarLink href="#">Docs</StatusBarLink>
        <StatusBarLink><Keyboard aria-hidden="true" />Shortcuts</StatusBarLink>
        <StatusBarLink aria-expanded>Open</StatusBarLink>
      </StatusBar>
    </div></div>
    <div className="sys-board-row"><code>narrow</code><div>
      <div style={{ width: 280, maxWidth: "100%" }}>
        <StatusBar status="Syncing 1,284 changes from the shared drive" meta="v1.0">
          <StatusBarLink href="#">Component reference</StatusBarLink>
          <StatusBarLink>Keyboard shortcuts</StatusBarLink>
          <StatusBarLink>Release notes</StatusBarLink>
        </StatusBar>
      </div>
    </div></div>
  </>
}
