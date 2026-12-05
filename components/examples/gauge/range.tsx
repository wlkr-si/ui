import { Gauge } from "@/registry/wlkr/gauge"

export default function GaugeRange() {
  return <div className="flex justify-center"><Gauge label="Memory" value={6.4} max={8} format={value => `${value} GB`} tone="warning" /></div>
}
