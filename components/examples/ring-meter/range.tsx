"use client"

import { RingMeter } from "@/registry/wlkr/ring-meter"

export default function RingMeterRange() {
  return <div className="flex flex-wrap items-start justify-center gap-8">
    <RingMeter value={5.4} min={0} max={8} segments={32} format={value => value.toFixed(1)} label="Memory GB" />
    <RingMeter value={212} min={0} max={500} label="Latency ms" />
  </div>
}
