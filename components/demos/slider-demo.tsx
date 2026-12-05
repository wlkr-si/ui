"use client"

import { Slider } from "@/registry/wlkr/slider"

const dollars = (value: number) => "$" + value.toLocaleString("en-US")

export function SliderDemo() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-5)", inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Slider label="Seats" defaultValue={12} min={1} max={50} showValue />
      <Slider label="Spend limit" defaultValue={1500} min={0} max={5000} step={250} format={dollars} showValue />
    </div>
  )
}
