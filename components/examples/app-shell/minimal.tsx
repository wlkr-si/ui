import { LayoutGrid } from "lucide-react"
import { AppHeader } from "@/registry/wlkr/app-header"
import { AppShell } from "@/registry/wlkr/app-shell"
import { Card, CardContent } from "@/registry/wlkr/card"
import { StatusBar } from "@/registry/wlkr/status-bar"

export default function AppShellMinimal() {
  return <AppShell
    mainAs="div"
    style={{ height: 280 }}
    header={<AppHeader home={{ label: "Northline", href: "#", icon: <LayoutGrid /> }} />}
    statusBar={<StatusBar status="Sample data" />}
  >
    <Card><CardContent>Header, main and status bar only</CardContent></Card>
  </AppShell>
}
