import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Progress } from "@/registry/wlkr/progress"
import { SidePanel } from "@/registry/wlkr/side-panel"

export function SidePanelDemo() {
  return <div className="flex h-80 justify-center">
    <SidePanel>
      <Card>
        <CardHeader><CardTitle>Storage</CardTitle></CardHeader>
        <CardContent><Progress label="Used" value={42} /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Next review</CardTitle></CardHeader>
        <CardContent>Thursday at 10:00</CardContent>
      </Card>
    </SidePanel>
  </div>
}
