import { Gauge } from "@/registry/wlkr/gauge"

export default function GaugeDefault() {
  return <div className="flex justify-center"><Gauge label="Storage" value={68} /></div>
}
