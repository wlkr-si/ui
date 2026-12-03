import { AppHeader } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { StatusBar } from "@/registry/wlkr/status-bar"
import { Tabs } from "@/registry/wlkr/tabs"

export default function AppShellFlush() {
  return <AppShell
    flush
    mainAs="div"
    style={{ height: 280 }}
    header={<AppHeader home={{ label: "Northline", href: "#" }} />}
    statusBar={<StatusBar status="Sample data" />}
  >
    <Tabs aria-label="Open views" items={[
      { value: "overview", label: "Overview", panel: <p style={{ padding: "var(--wlkr-layout-gutter)", margin: 0 }}>Overview</p> },
      { value: "activity", label: "Activity", panel: <p style={{ padding: "var(--wlkr-layout-gutter)", margin: 0 }}>Activity</p> },
    ]} />
  </AppShell>
}
