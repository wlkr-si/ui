import { RankedBars } from "@/registry/wlkr/ranked-bars"

export default function RankedBarsPercentage() {
  return <RankedBars className="w-full" label="Feature adoption" max={100} unit="%" items={[
    { label: "Analytics", value: 84 },
    { label: "Automations", value: 63 },
    { label: "Integrations", value: 50 },
    { label: "Scheduled reports", value: 0 },
  ]} />
}
