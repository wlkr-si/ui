import { DonutChart } from "@/registry/wlkr/donut-chart"

const seats = [
  { label: "Active", value: 34 },
  { label: "Invited", value: 6 },
  { label: "Open", value: 10 },
]

export default function Compact() {
  return <DonutChart label="Seats by status" centerLabel="Seats" data={seats} diameter={120} hideLegend />
}
