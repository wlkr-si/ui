import { Popover } from "@/registry/wlkr/popover"
import { StatusBar, StatusBarLink } from "@/registry/wlkr/status-bar"
import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusBarPopover() {
  return <StatusBar status={<StatusDot status="warning" size="sm" truncate>Sync delayed</StatusDot>}>
    <Popover side="top" align="end" title="Sync" trigger={<StatusBarLink>Details</StatusBarLink>}>Last finished 12 minutes ago.</Popover>
  </StatusBar>
}
