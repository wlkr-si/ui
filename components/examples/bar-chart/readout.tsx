"use client"

import * as React from "react"
import { BarChart, type BarChartDatum } from "@/registry/wlkr/bar-chart"

const scores = [
  { id: "aster-4", label: "Aster 4", value: 91 },
  { id: "keel-large", label: "Keel Large", value: 84 },
  { id: "aster-4-mini", label: "Aster 4 Mini", value: 77 },
  { id: "meadow-2", label: "Meadow 2", value: 68 },
  { id: "keel-small", label: "Keel Small", value: 55 },
].map(score => ({ ...score, href: "#" + score.id }))

export default function Readout() {
  const [selected, setSelected] = React.useState<string | null>(null)

  function pick(datum: BarChartDatum, event: React.MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    setSelected(current => current === datum.id ? null : datum.id ?? null)
  }

  return (
    <BarChart
      label="Score by model"
      data={scores}
      orientation="auto"
      max={100}
      showValues
      selected={selected}
      onPick={pick}
      onDismiss={() => setSelected(null)}
      readout={datum => <>
        <strong>{datum.label}</strong>
        <span>Score {datum.value} of 100</span>
        <a className="underline underline-offset-2" href={datum.href}>Open model</a>
      </>}
    />
  )
}
