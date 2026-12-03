import { Sparkline } from "@/registry/wlkr/sparkline"
import { Stat } from "@/registry/wlkr/stat"

export function StatDemo() {
  return <Stat
    label="Recordings"
    value={128}
    trend={{ direction: "up", value: "12%" }}
    note="This year"
    chart={<Sparkline data={[64, 70, 68, 81, 90, 88, 102, 110, 121, 128]} label="Recordings" height={32} />}
  />
}
