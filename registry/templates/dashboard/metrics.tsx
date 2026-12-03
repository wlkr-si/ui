import { Stat, Stats } from "@/registry/wlkr/stat"
import { metrics } from "./data"

export function DashboardMetrics() {
  return <Stats role="group" aria-label="Dashboard metrics">
    {metrics.map(metric => <Stat key={metric.label} label={metric.label} value={metric.value} />)}
  </Stats>
}
