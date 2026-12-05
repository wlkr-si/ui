import { NumberInput } from "@/registry/wlkr/number-input"

export default function Example() {
  return <div style={{ display: "grid", gap: "var(--wlkr-space-3)", justifyItems: "start" }}>
    <NumberInput size="xs" aria-label="Retries, extra small" defaultValue={3} min={0} max={10} />
    <NumberInput size="sm" aria-label="Retries, small" defaultValue={3} min={0} max={10} />
    <NumberInput aria-label="Retries, default" defaultValue={3} min={0} max={10} />
    <NumberInput size="lg" aria-label="Retries, large" defaultValue={3} min={0} max={10} />
  </div>
}
