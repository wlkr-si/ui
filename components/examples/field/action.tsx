import { Button } from "@/registry/wlkr/button"
import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"

export default function FieldAction() {
  return <Field
    label="Password"
    action={<Button variant="link" size="sm" asChild><a href="#reset">Forgot password?</a></Button>}
    className="w-full max-w-sm"
  >
    <Input className="w-full" name="password" type="password" autoComplete="current-password" placeholder="Your password" />
  </Field>
}
