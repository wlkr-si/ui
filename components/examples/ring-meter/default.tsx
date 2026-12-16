import { RingMeter } from "@/registry/wlkr/ring-meter"

export default function RingMeterDefault() {
  return <div className="flex justify-center"><RingMeter value={68} label="Disk" /></div>
}
