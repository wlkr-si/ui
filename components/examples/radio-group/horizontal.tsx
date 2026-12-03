import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export default function RadioGroupHorizontal() {
  return <RadioGroup aria-label="Delivery method" orientation="horizontal" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
