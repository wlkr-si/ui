import { BarChart } from "@/registry/wlkr/bar-chart"

const deploys = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 9 },
  { label: "Thu", value: 22 },
  { label: "Fri", value: 15 },
  { label: "Sat", value: 4 },
  { label: "Sun", value: 2 },
]

export default function Single() {
  return <BarChart label="Deploys this week" data={deploys} />
}
