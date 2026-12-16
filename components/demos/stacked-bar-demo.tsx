import * as stylex from "@stylexjs/stylex"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { StackedBar } from "@/registry/wlkr/stacked-bar"

const styles = stylex.create({ demo: { maxWidth: 320 } })

export function StackedBarDemo() {
  return <Card className="w-full" xstyle={styles.demo}>
    <CardHeader><CardTitle>Storage</CardTitle></CardHeader>
    <CardContent>
      <StackedBar label="Storage" total={100} format={value => `${value} GB`} segments={[{ name: "Recordings", value: 42 }, { name: "Scores", value: 18 }, { name: "Backups", value: 9 }]} />
    </CardContent>
  </Card>
}
