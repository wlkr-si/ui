import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export default function RadioGroupDisabled() {
  return <RadioGroup aria-label="Delivery method" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express" disabled>Express</RadioGroupItem>
  </RadioGroup>
}
