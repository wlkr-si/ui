import type * as React from "react"
import { DonutChart } from "@/registry/wlkr/donut-chart"

const issues = [
  { label: "Done", value: 48 },
  { label: "In review", value: 12 },
  { label: "In progress", value: 17 },
  { label: "Backlog", value: 23 },
]

const thin = { "--wlkr-donut-chart-stroke": "0.375rem", "--wlkr-donut-chart-stroke-active": "0.625rem" } as React.CSSProperties

export default function Thickness() {
  return <DonutChart label="Issues in this cycle by status" centerLabel="Issues" data={issues} style={thin} />
}
