import { StatusBar, StatusBarLink } from "@/registry/wlkr/status-bar"
import { StatusDot } from "@/registry/wlkr/status-dot"

export default function StatusBarDefault() {
  return <StatusBar status={<StatusDot status="idle" size="sm" truncate>Sample data</StatusDot>} meta="v1.0">
    <StatusBarLink href="#">Docs</StatusBarLink>
    <StatusBarLink href="#">Changelog</StatusBarLink>
  </StatusBar>
}
