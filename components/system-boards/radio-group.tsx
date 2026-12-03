import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

const sizes = ["xs", "sm", "default", "lg"] as const

export default function RadioGroupBoard() {
  return <>
    {sizes.map(size => <div key={size} className="sys-board-row"><code>{size}</code><div>
      <RadioGroup size={size} orientation="horizontal" defaultValue="standard" aria-label={`Delivery method (${size})`}>
        <RadioGroupItem value="standard">Standard</RadioGroupItem>
        <RadioGroupItem value="express">Express</RadioGroupItem>
      </RadioGroup>
    </div></div>)}
    <div className="sys-board-row"><code>states</code><div>
      <RadioGroup defaultValue="standard" aria-label="Delivery method">
        <RadioGroupItem value="standard">Standard</RadioGroupItem>
        <RadioGroupItem value="express" disabled>Express</RadioGroupItem>
      </RadioGroup>
      <RadioGroup aria-invalid required aria-label="Delivery speed">
        <RadioGroupItem value="regular">Regular</RadioGroupItem>
        <RadioGroupItem value="overnight">Overnight</RadioGroupItem>
      </RadioGroup>
    </div></div>
  </>
}
