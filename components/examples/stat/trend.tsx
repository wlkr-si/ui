import { Stat, Stats } from "@/registry/wlkr/stat"

export default function StatTrends() {
  return <Stats>
    <Stat label="Total users" value="12,482" trend={{ direction: "up", value: "12%" }} />
    <Stat label="Open issues" value="38" trend={{ direction: "down", value: "5%" }} />
    <Stat label="Uptime" value="99.9%" trend={{ direction: "flat", value: "0%" }} />
  </Stats>
}
