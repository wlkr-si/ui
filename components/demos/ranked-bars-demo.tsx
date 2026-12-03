import { ChartCard } from "@/registry/wlkr/chart-card"
import { RankedBars } from "@/registry/wlkr/ranked-bars"

export function RankedBarsDemo() {
  return <ChartCard className="w-full" title="Top features">
    <RankedBars label="Top features" max={100} unit="%" items={[
      { label: "Analytics", value: 84 },
      { label: "Automations", value: 63 },
      { label: "Integrations", value: 50 },
      { label: "Exports", value: 36 },
      { label: "Sharing", value: 25 },
    ]} />
  </ChartCard>
}
