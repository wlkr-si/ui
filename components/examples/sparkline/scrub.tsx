"use client"

import * as React from "react"
import { Sparkline } from "@/registry/wlkr/sparkline"

const visits = [42, 44, 41, 47, 52, 50, 49, 55, 58, 54, 60, 63]

export default function SparklineScrub() {
  const [value, setValue] = React.useState<number | null>(null)
  return <div className="flex items-center gap-[var(--wlkr-space-4)]">
    <Sparkline data={visits} label="Visits" onScrub={point => setValue(point ? point.value : null)} />
    <output className="min-w-[var(--wlkr-space-8)] font-[family-name:var(--wlkr-font-mono)] text-[length:var(--wlkr-text-md)] tabular-nums">{value ?? visits[visits.length - 1]}</output>
  </div>
}
