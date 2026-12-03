import { ChartCard } from "@/registry/wlkr/chart-card"
import { LineChart } from "@/registry/wlkr/line-chart"

export default function LineChartEmpty() {
  return <ChartCard className="w-full" title="Weekly signups">
    <LineChart label="Weekly signups" series={[]} />
  </ChartCard>
}
