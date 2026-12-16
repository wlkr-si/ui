import { StatusBar, StatusBarLink } from "@/registry/wlkr/status-bar"
import { StatusDot } from "@/registry/wlkr/status-dot"

export function StatusBarDemo() {
  return <StatusBar status={<StatusDot status="live" size="sm" truncate>All systems normal</StatusDot>} meta="v1.0">
    <StatusBarLink href="#">Docs</StatusBarLink>
    <StatusBarLink>Shortcuts</StatusBarLink>
  </StatusBar>
}
