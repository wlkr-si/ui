import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"

export default function FieldDefault() {
  return <Field label="Project name" className="w-full max-w-sm">
    <Input className="w-full" name="project" defaultValue="Catalog" />
  </Field>
}
