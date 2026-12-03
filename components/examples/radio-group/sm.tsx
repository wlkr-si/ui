import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export default function RadioGroupSm() {
  return <RadioGroup aria-label="Delivery method" size="sm" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
