"use client"

import { useEffect, useState } from "react"
import { Gauge } from "@/registry/wlkr/gauge"

const readings = [68, 74, 91, 83, 52]

export function GaugeDemo() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setStep(current => (current + 1) % readings.length), 2400)
    return () => clearInterval(timer)
  }, [])
  const value = readings[step]
  return <div className="flex justify-center">
    <Gauge label="Storage" value={value} tone={value >= 90 ? "danger" : value >= 80 ? "warning" : "neutral"} />
  </div>
}
