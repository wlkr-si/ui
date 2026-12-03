import { Sparkline } from "@/registry/wlkr/sparkline"
import { Stat } from "@/registry/wlkr/stat"

export default function StatChart() {
  return <Stat label="Requests" value="8,204" chart={<Sparkline data={[40, 44, 42, 47, 52, 50, 55, 58, 54, 61]} label="Requests" height={32} />} />
}
