import SliderControlled from "@/components/examples/slider/controlled"
import SliderFormat from "@/components/examples/slider/format"
import SliderSizes from "@/components/examples/slider/sizes"
import { Slider } from "@/registry/wlkr/slider"

export default function SliderBoard() {
  return <>
    <div className="sys-board-row"><code>sizes</code><div><SliderSizes /></div></div>
    <div className="sys-board-row"><code>format</code><div><SliderFormat /></div></div>
    <div className="sys-board-row"><code>controlled</code><div><SliderControlled /></div></div>
    <div className="sys-board-row"><code>bare, disabled</code><div style={{ display: "grid", gap: "var(--wlkr-space-4)", inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Slider aria-label="Volume" defaultValue={35} />
      <Slider label="Locked by plan" defaultValue={60} showValue disabled />
    </div></div>
  </>
}
