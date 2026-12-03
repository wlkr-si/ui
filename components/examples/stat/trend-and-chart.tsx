import { Sparkline } from "@/registry/wlkr/sparkline"
import { Stat, Stats } from "@/registry/wlkr/stat"

const metrics = [
  { label: "Total users", value: "12,482", trend: { direction: "up", value: "12%" }, data: [40, 44, 42, 47, 52, 50, 55, 58, 54, 61] },
  { label: "Active projects", value: "342", trend: { direction: "up", value: "8%" }, data: [30, 28, 31, 33, 29, 34, 36, 35, 38, 40] },
  { label: "Open issues", value: "38", trend: { direction: "down", value: "5%" }, data: [52, 55, 50, 48, 49, 45, 44, 41, 42, 38] },
  { label: "Uptime", value: "99.9%", trend: { direction: "flat", value: "0%" }, data: [50, 51, 50, 50, 49, 50, 51, 50, 50, 50], min: 0, max: 100 },
] as const

export default function StatTrendAndChart() {
  return <Stats>
    {metrics.map(({ data, label, ...metric }) => <Stat
      key={label}
      label={label}
      value={metric.value}
      trend={metric.trend}
      chart={<Sparkline data={[...data]} min={"min" in metric ? metric.min : undefined} max={"max" in metric ? metric.max : undefined} label={label} height={32} />}
    />)}
  </Stats>
}
