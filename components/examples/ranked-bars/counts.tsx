import { RankedBars } from "@/registry/wlkr/ranked-bars"

export default function RankedBarsCounts() {
  return <RankedBars className="w-full" label="New projects by team" items={[
    { label: "Design", value: 1120 },
    { label: "Operations", value: 780 },
    { label: "Engineering", value: 315 },
  ]} />
}
