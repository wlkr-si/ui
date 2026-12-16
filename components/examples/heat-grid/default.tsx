import { HeatGrid } from "@/registry/wlkr/heat-grid"
import { activity } from "./data"

const END = "2026-11-20"
const days = activity({ end: END, days: 186 })

export default function HeatGridDefault() {
  return <HeatGrid label="Commits" data={days} end={END} unit={["commit", "commits"]} />
}
