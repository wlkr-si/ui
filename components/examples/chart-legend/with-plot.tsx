import { signupSeries } from "@/components/examples/line-chart/data"
import { ChartCard } from "@/registry/wlkr/chart-card"
import { ChartLegend } from "@/registry/wlkr/chart-legend"
import { LineChart } from "@/registry/wlkr/line-chart"

export default function ChartLegendWithPlot() {
  return <ChartCard className="w-full" title="Signups by channel" legend={<ChartLegend series={signupSeries} />}>
    <LineChart label="Monthly signups by channel" series={signupSeries} />
  </ChartCard>
}
