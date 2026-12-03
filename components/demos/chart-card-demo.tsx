import { signupSeries } from "@/components/examples/line-chart/data"
import { ChartCard } from "@/registry/wlkr/chart-card"
import { ChartLegend } from "@/registry/wlkr/chart-legend"
import { LineChart } from "@/registry/wlkr/line-chart"

export function ChartCardDemo() {
  return <ChartCard
    className="w-full"
    title="Signups by channel"
    legend={<ChartLegend series={signupSeries} />}
    footnote="New accounts created each month."
  >
    <LineChart label="Monthly signups by channel" series={signupSeries} />
  </ChartCard>
}
