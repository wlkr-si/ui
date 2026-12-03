import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"

export default function FieldError() {
  return <Field label="Email address" error="Enter a complete email address." className="w-full max-w-sm">
    <Input className="w-full" name="email" type="email" defaultValue="alex@" />
  </Field>
}
