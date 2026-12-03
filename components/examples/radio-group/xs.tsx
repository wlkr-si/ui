import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export default function RadioGroupXs() {
  return <RadioGroup aria-label="Delivery method" size="xs" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
