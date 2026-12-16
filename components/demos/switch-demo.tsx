import * as stylex from "@stylexjs/stylex"
import { Switch } from "@/registry/wlkr/switch"

/** The docs preview caps its demo at 560px; StyleX outranks page rules, so the demo states the cap itself. */
const styles = stylex.create({ demo: { maxWidth: 560 } })

export function SwitchDemo() {
  return <Switch xstyle={styles.demo}>Email notifications</Switch>
}
