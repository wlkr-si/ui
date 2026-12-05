import { NumberInput } from "@/registry/wlkr/number-input"

export default function Example() {
  return <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--wlkr-space-3)" }}>
    <NumberInput aria-label="Seats, locked by your plan" defaultValue={5} disabled />
    <NumberInput aria-label="Seats, over the plan limit" defaultValue={32} min={1} aria-invalid />
  </div>
}
