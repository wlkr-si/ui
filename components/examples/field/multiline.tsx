import { Field } from "@/registry/wlkr/field"
import { Textarea } from "@/registry/wlkr/textarea"

export default function FieldMultiline() {
  return <Field label="Delivery instructions" className="w-full max-w-sm">
    <Textarea className="w-full" name="instructions" defaultValue="Leave at reception." />
  </Field>
}
