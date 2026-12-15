import Link from "next/link"
import { Button } from "@/registry/wlkr/button"
import { ChartCard } from "@/registry/wlkr/chart-card"
import { RankedBars } from "@/registry/wlkr/ranked-bars"

export default function ChartCardWithAction() {
  return <ChartCard className="w-full" title="Feature adoption" actions={
    <Button size="sm" variant="secondary" asChild><Link href="/components/ranked-bars">View rankings</Link></Button>
  }>
    <RankedBars label="Feature adoption" max={100} unit="%" items={[
      { label: "Analytics", value: 84 },
      { label: "Automations", value: 63 },
      { label: "Integrations", value: 50 },
    ]} />
  </ChartCard>
}
