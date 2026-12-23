"use client"

import * as React from "react"
import { BarChart } from "@/registry/wlkr/bar-chart"
import { ChartCard } from "@/registry/wlkr/chart-card"
import { ChartLegend, type ChartLegendSeries } from "@/registry/wlkr/chart-legend"

const north = { id: "north", label: "North Lab", color: "#e36b40", mark: "M8 0l2.4 5.1 5.6.7-4.1 3.9 1.1 5.6L8 12.5l-5 2.8 1.1-5.6L0 5.8l5.6-.7Z" }
const harbour = { id: "harbour", label: "Harbour", color: "#337aef", mark: "M1 8a7 7 0 1 1 14 0 7 7 0 1 1-14 0Z" }
const field = { id: "field", label: "Field Works", color: "#bb4cb5", mark: <path d="M8 2l6 12H2Z" fill="none" stroke="currentColor" strokeWidth="2.5" /> }
const labs: ChartLegendSeries[] = [north, harbour, field]

const models = [
  { label: "Aster 4", value: 91, series: north },
  { label: "Keel Large", value: 84, series: harbour },
  { label: "Aster 4 Mini", value: 77, series: north },
  { label: "Meadow 2", value: 68, series: field },
  { label: "Keel Small", value: 55, series: harbour },
  { label: "Meadow 1", value: 39, series: field },
  { label: "Keel Preview", value: null, series: harbour },
].map(model => ({ ...model, href: "#" + model.label.toLowerCase().replaceAll(" ", "-") }))

export default function Identity() {
  const [picked, setPicked] = React.useState<string[]>([])
  const shown = picked.length ? models.filter(model => picked.includes(model.series.id)) : models
  return (
    <ChartCard className="w-full" title="Score by model" legend={<ChartLegend aria-label="Labs" series={labs} selected={picked} onSelectedChange={setPicked} />}>
      <BarChart label="Score by model" data={shown} orientation="auto" max={100} showValues />
    </ChartCard>
  )
}
