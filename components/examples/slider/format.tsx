"use client"

import { Slider } from "@/registry/wlkr/slider"

const dollars = (value: number) => "$" + value.toLocaleString("en-US")
const percent = (value: number) => value + "%"

export default function SliderFormat() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-5)", inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Slider label="Monthly spend limit" defaultValue={1500} min={0} max={5000} step={250} format={dollars} showValue />
      <Slider label="Alert threshold" defaultValue={80} min={50} max={100} step={5} format={percent} showValue />
    </div>
  )
}
