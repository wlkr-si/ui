import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"

export default function FieldHint() {
  return <Field label="Workspace URL" hint="Use lowercase letters, numbers and hyphens." className="w-full max-w-sm">
    <Input className="w-full" name="workspace" />
  </Field>
}
