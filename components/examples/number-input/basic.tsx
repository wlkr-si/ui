import { NumberInput } from "@/registry/wlkr/number-input"

export default function Example() {
  return <NumberInput aria-label="Seats" defaultValue={12} min={1} max={250} />
}
