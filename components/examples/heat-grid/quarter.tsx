import { HeatGrid } from "@/registry/wlkr/heat-grid"
import { activity } from "./data"

const END = "2026-11-20"
const days = activity({ end: END, days: 91, seed: 7, quiet: 0.3 })

export default function HeatGridQuarter() {
  return <HeatGrid label="Deploys this quarter" data={days} end={END} weeks={13} weekStart={1} cell={14} unit={["deploy", "deploys"]} />
}
