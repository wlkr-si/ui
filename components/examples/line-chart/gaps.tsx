import { ChartCard } from "@/registry/wlkr/chart-card"
import { LineChart } from "@/registry/wlkr/line-chart"

export default function LineChartGaps() {
  return <ChartCard className="w-full" title="Weekly net change">
    <LineChart label="Weekly net change" series={[{
      id: "change", label: "Net change",
      points: [12, -8, null, 6, 18, 9].map((value, week) => ({ time: Date.UTC(2026, 0, 1 + week * 7), value })),
    }]} />
  </ChartCard>
}
