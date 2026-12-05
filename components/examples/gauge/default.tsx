import { Gauge } from "@/registry/wlkr/gauge"

export default function GaugeDefault() {
  return <Gauge label="Storage" value={68} />
}
