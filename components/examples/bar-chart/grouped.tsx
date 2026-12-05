import { BarChart } from "@/registry/wlkr/bar-chart"

const quarters = ["Q1", "Q2", "Q3", "Q4"]
const tickets = [
  { name: "Opened", values: [184, 212, 196, 241] },
  { name: "Resolved", values: [171, 205, 203, 228] },
  { name: "Escalated", values: [22, 31, 18, 27] },
]

export default function Grouped() {
  return <BarChart label="Support tickets by quarter" labels={quarters} series={tickets} />
}
