"use client"

import * as React from "react"
import { NumberInput } from "@/registry/wlkr/number-input"

const row: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--wlkr-space-4)" }
const label: React.CSSProperties = { color: "var(--wlkr-content-primary)", fontSize: "var(--wlkr-text-sm)", fontWeight: "var(--wlkr-weight-medium)" }

export function NumberInputDemo() {
  const [seats, setSeats] = React.useState<number | null>(12)
  const [storage, setStorage] = React.useState<number | null>(250)

  return <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "calc(var(--wlkr-space-20) * 4)" }}>
    <div style={row}>
      <label htmlFor="number-input-demo-seats" style={label}>Seats</label>
      <NumberInput id="number-input-demo-seats" value={seats} onValueChange={setSeats} min={1} max={250} />
    </div>
    <div style={row}>
      <label htmlFor="number-input-demo-storage" style={label}>Storage</label>
      <NumberInput id="number-input-demo-storage" value={storage} onValueChange={setStorage} suffix="GB" min={50} max={2000} step={50} />
    </div>
  </div>
}
