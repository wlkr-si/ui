import { HeatGrid } from "@/registry/wlkr/heat-grid"
import { activity } from "./data"

const END = "2026-11-20"
const days = activity({ end: END, days: 119, seed: 42 })

export default function HeatGridLevels() {
  return <HeatGrid label="Reviews" data={days} end={END} weeks={17} levels={[1, 4, 8, 12]} showMonths={false} unit={["review", "reviews"]} />
}
