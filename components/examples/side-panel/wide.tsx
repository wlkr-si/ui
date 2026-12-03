import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { SidePanel } from "@/registry/wlkr/side-panel"

export default function SidePanelWide() {
  return <SidePanel style={{ width: "100%", height: "auto", borderLeft: 0 }}>
    <Card><CardHeader><CardTitle>Next review</CardTitle></CardHeader><CardContent>Thursday at 10:00</CardContent></Card>
    <Card><CardHeader><CardTitle>Owner</CardTitle></CardHeader><CardContent>Avery Quinn</CardContent></Card>  </SidePanel>
}
