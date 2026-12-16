import * as stylex from "@stylexjs/stylex"
import { Textarea } from "@/registry/wlkr/textarea"

const styles = stylex.create({ textarea: { maxWidth: 560 } })

export function TextareaDemo() {
  return <Textarea className="w-full" xstyle={styles.textarea} aria-label="Delivery instructions" placeholder="Delivery instructions" />
}
