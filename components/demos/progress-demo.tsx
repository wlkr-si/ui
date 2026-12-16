import * as stylex from "@stylexjs/stylex"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { Progress } from "@/registry/wlkr/progress"

const styles = stylex.create({ demo: { maxWidth: 320 } })

export function ProgressDemo() {
  return <Card className="w-full" xstyle={styles.demo}>
    <CardHeader><CardTitle>Workspace setup</CardTitle></CardHeader>
    <CardContent className="grid gap-[var(--wlkr-space-3)]">
      <Progress label="Setup tasks" value={2} max={5} />
      <Progress label="Syncing files" />
    </CardContent>
  </Card>
}
