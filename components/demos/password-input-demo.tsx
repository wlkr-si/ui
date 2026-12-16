"use client"

import { Field } from "@/registry/wlkr/field"
import { PasswordInput } from "@/registry/wlkr/password-input"

const rules = [
  { label: "8 characters or more", test: (value: string) => value.length >= 8 },
  { label: "A letter and a number", test: (value: string) => /\p{L}/u.test(value) && /\d/.test(value) },
]

export function PasswordInputDemo() {
  return <Field label="Password" className="w-full max-w-xs">
    <PasswordInput className="w-full" autoComplete="new-password" rules={rules} />
  </Field>
}
