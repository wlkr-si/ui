import { NumberInput } from "@/registry/wlkr/number-input"

export default function Example() {
  return <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--wlkr-space-3)" }}>
    <NumberInput aria-label="Monthly budget in dollars" prefix="$" defaultValue={450} min={0} max={5000} step={50} />
    <NumberInput aria-label="Storage" suffix="GB" defaultValue={250} min={50} max={2000} step={50} />
  </div>
}
