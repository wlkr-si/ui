import { ChartCard } from "@/registry/wlkr/chart-card"
import { LineChart } from "@/registry/wlkr/line-chart"

export default function LineChartSingle() {
  return <ChartCard className="w-full" title="Active users">
    <LineChart label="Monthly active users" series={[{
      id: "users", label: "Active users",
      points: [440, 580, 545, 691, 804, 910].map((value, month) => ({ time: Date.UTC(2026, month, 1), value })),
    }]} />
  </ChartCard>
}
