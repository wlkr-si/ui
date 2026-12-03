import { ChartLegend } from "@/registry/wlkr/chart-legend"

export default function ChartLegendStandalone() {
  return <ChartLegend series={[
    { id: "search", label: "Search", color: 3 },
    { id: "email", label: "Email", color: 4 },
  ]} />
}
