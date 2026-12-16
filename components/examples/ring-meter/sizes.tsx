import { RingMeter } from "@/registry/wlkr/ring-meter"

export default function RingMeterSizes() {
  return <div className="flex flex-wrap items-center justify-center gap-6">
    <RingMeter value={24} size={88} thickness={8} segments={24} label="CPU" />
    <RingMeter value={56} size={120} thickness={10} segments={32} label="GPU" />
    <RingMeter value={91} label="Fans" />
  </div>
}
