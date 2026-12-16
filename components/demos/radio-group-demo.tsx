import * as stylex from "@stylexjs/stylex"
import { RadioGroup, RadioGroupItem } from "@/registry/wlkr/radio-group"

/** The docs preview caps its demo at 560px; StyleX outranks page rules, so the demo states the cap itself. */
const styles = stylex.create({ demo: { maxWidth: 560 } })

export function RadioGroupDemo() {
  return <RadioGroup aria-label="Delivery method" defaultValue="standard" xstyle={styles.demo}>
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>
}
