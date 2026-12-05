"use client"

import { DonutChart } from "@/registry/wlkr/donut-chart"

const spend = [
  { label: "Compute", value: 4820 },
  { label: "Storage", value: 1960 },
  { label: "Bandwidth", value: 1240 },
  { label: "Seats", value: 880 },
  { label: "Add-ons", value: 310 },
]

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

export default function Formatted() {
  return <DonutChart label="Spend this month by service" centerLabel="This month" data={spend} formatValue={value => dollars.format(value)} />
}
