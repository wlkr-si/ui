import { ChartCard } from "@/registry/wlkr/chart-card"
import { ChartLegend } from "@/registry/wlkr/chart-legend"
import { LineChart } from "@/registry/wlkr/line-chart"

const series = [
  { label: "Organic", values: [81, 83, 89, 86, 92, 96] },
  { label: "Referrals", values: [58, 76, 69, 73, 77, 82] },
  { label: "Search", values: [65, 63, 60, 63, 68, 70] },
  { label: "Email", values: [31, 52, 46, 54, 58, 57] },
  { label: "Community", values: [42, 38, 45, 39, 41, 44] },
  { label: "Events", values: [28, 31, 25, 32, 30, 32] },
  { label: "Partners", values: [12, 13, 16, 19, 17, 21] },
  { label: "Direct", values: [5, 8, 6, 10, 7, 10] },
].map(({ label, values }) => ({
  id: label,
  label,
  points: values.map((value, month) => ({ time: Date.UTC(2026, month, 1), value })),
}))

export default function LineChartEightSeries() {
  return <ChartCard className="w-full" title="New projects by channel" legend={<ChartLegend series={series} />}>
    <LineChart label="Monthly projects by channel" series={series} />
  </ChartCard>
}
