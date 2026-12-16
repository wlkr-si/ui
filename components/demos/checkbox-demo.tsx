import * as stylex from "@stylexjs/stylex"
import { Checkbox } from "@/registry/wlkr/checkbox"

/** The docs preview caps its demo at 560px; StyleX outranks page rules, so the demo states the cap itself. */
const styles = stylex.create({ demo: { maxWidth: 560 } })

export function CheckboxDemo() {
  return <Checkbox defaultChecked xstyle={styles.demo}>Include attachments</Checkbox>
}
