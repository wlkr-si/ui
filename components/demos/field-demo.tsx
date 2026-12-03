import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"

export function FieldDemo() {
  return <Field label="Project name" className="w-full max-w-sm">
    <Input className="w-full" name="project" defaultValue="Catalog" />
  </Field>
}
