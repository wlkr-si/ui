import { Slider } from "@/registry/wlkr/slider"

export default function SliderLabelled() {
  return (
    <div style={{ inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Slider label="Seats" defaultValue={12} min={1} max={50} showValue />
    </div>
  )
}
