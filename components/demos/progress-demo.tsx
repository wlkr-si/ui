import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Progress } from "@/registry/wlkr/progress"

export function ProgressDemo() {
  return <Card className="w-full" style={{ maxInlineSize: 320 }}>
    <CardHeader><CardTitle>Workspace setup</CardTitle></CardHeader>
    <CardContent className="grid gap-[var(--wlkr-space-3)]">
      <Progress label="Setup tasks" value={2} max={5} />
      <Progress label="Syncing files" />
    </CardContent>
  </Card>
}
