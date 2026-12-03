import { ChartLegend } from "@/registry/wlkr/chart-legend"

export function ChartLegendDemo() {
  return <ChartLegend series={[
    { id: "organic", label: "Organic" },
    { id: "referrals", label: "Referrals" },
    { id: "search", label: "Search" },
    { id: "email", label: "Email" },
  ]} />
}
