import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { SidePanel } from "@/registry/wlkr/side-panel"

export default function SidePanelDefault() {
  return <div style={{ height: 280 }}>
    <SidePanel>
      <Card><CardHeader><CardTitle>Next review</CardTitle></CardHeader><CardContent>Thursday at 10:00</CardContent></Card>
      <Card><CardHeader><CardTitle>Owner</CardTitle></CardHeader><CardContent>Avery Quinn</CardContent></Card>
    </SidePanel>
  </div>
}
