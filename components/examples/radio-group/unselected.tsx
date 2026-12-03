import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export default function RadioGroupUnselected() {
  return <RadioGroup aria-label="Delivery method">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
