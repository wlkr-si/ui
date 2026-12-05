import { Slider } from "@/registry/wlkr/slider"

export default function SliderSizes() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-4)", inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Slider size="xs" label="Extra small" defaultValue={20} showValue />
      <Slider size="sm" label="Small" defaultValue={40} showValue />
      <Slider label="Default" defaultValue={60} showValue />
      <Slider size="lg" label="Large" defaultValue={80} showValue />
    </div>
  )
}
