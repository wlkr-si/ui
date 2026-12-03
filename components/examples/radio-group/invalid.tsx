import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

export default function RadioGroupInvalid() {
  return <RadioGroup aria-label="Delivery method" aria-invalid required>
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
