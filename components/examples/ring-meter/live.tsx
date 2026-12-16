"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { RingMeter } from "@/registry/wlkr/ring-meter"

export default function RingMeterLive() {
  const [done, setDone] = React.useState(12)
  return <div className="flex flex-col items-center gap-4">
    <RingMeter value={done} max={20} segments={20} format={value => `${value} of 20`} aria-label="Builds today">
      <span className="font-mono text-sm tabular-nums">{done}/20</span>
    </RingMeter>
    <div className="flex gap-2">
      <Button size="sm" variant="secondary" disabled={done <= 0} onClick={() => setDone(value => Math.max(0, value - 1))}>Fewer</Button>
      <Button size="sm" variant="secondary" disabled={done >= 20} onClick={() => setDone(value => Math.min(20, value + 1))}>More</Button>
    </div>
  </div>
}
