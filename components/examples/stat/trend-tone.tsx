import { Stat } from "@/registry/wlkr/stat"

export default function StatTrendTone() {
  return <Stat label="Bounce rate" value="31%" trend={{ direction: "down", value: "4%", tone: "success" }} />
}
