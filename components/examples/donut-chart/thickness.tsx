import { DonutChart } from "@/registry/wlkr/donut-chart"

const issues = [
  { label: "Done", value: 48 },
  { label: "In review", value: 12 },
  { label: "In progress", value: 17 },
  { label: "Backlog", value: 23 },
]

export default function Thickness() {
  return <DonutChart label="Issues in this cycle by status" centerLabel="Issues" data={issues} thickness={6} activeThickness={10} />
}
