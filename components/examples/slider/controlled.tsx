"use client"

import * as React from "react"
import { Slider } from "@/registry/wlkr/slider"

const seatPrice = 12

export default function SliderControlled() {
  const [seats, setSeats] = React.useState(8)

  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Slider label="Seats" value={seats} onValueChange={setSeats} min={1} max={40} showValue />
      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--wlkr-content-secondary)", fontSize: "var(--wlkr-text-sm)" }}>
        <span>Monthly total</span>
        <span style={{ color: "var(--wlkr-content-primary)", fontFamily: "var(--wlkr-font-mono)", fontVariantNumeric: "tabular-nums" }}>{"$" + (seats * seatPrice).toLocaleString("en-US")}</span>
      </div>
    </div>
  )
}
