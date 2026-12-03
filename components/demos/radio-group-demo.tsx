import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export function RadioGroupDemo() {
  return <RadioGroup aria-label="Delivery method" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
