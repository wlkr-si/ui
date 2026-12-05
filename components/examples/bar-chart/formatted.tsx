"use client"

import { BarChart } from "@/registry/wlkr/bar-chart"

const revenue = [
  { label: "Jan", value: 48200 },
  { label: "Feb", value: 51900 },
  { label: "Mar", value: 47350 },
  { label: "Apr", value: 58600 },
  { label: "May", value: 63100 },
  { label: "Jun", value: 71450 },
]

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const compactDollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" })

export default function Formatted() {
  return (
    <BarChart
      label="Monthly recurring revenue"
      data={revenue}
      formatValue={value => dollars.format(value)}
      formatTick={value => compactDollars.format(value)}
    />
  )
}
