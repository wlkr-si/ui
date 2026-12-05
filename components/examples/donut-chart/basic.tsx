import { DonutChart } from "@/registry/wlkr/donut-chart"

const storage = [
  { label: "Images", value: 42 },
  { label: "Video", value: 31 },
  { label: "Documents", value: 18 },
  { label: "Backups", value: 9 },
]

export default function Basic() {
  return <DonutChart label="Storage by type in gigabytes" centerLabel="GB used" data={storage} />
}
