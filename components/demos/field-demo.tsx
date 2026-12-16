import * as stylex from "@stylexjs/stylex"
import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"

const styles = stylex.create({ field: { maxWidth: 560 } })

export function FieldDemo() {
  return <Field label="Project name" className="w-full" xstyle={styles.field}>
    <Input className="w-full" name="project" defaultValue="Catalog" />
  </Field>
}
