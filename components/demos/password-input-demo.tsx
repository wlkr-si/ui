"use client"

import * as stylex from "@stylexjs/stylex"
import { Field } from "@/registry/wlkr/field"
import { PasswordInput } from "@/registry/wlkr/password-input"

const rules = [
  { label: "8 characters or more", test: (value: string) => value.length >= 8 },
  { label: "A letter and a number", test: (value: string) => /\p{L}/u.test(value) && /\d/.test(value) },
]

/** The docs preview caps its demo at 560px; StyleX outranks page rules, so the demo states the cap itself. */
const styles = stylex.create({ demo: { maxWidth: 560 } })

export function PasswordInputDemo() {
  return <Field label="Password" className="w-full" xstyle={styles.demo}>
    <PasswordInput className="w-full" autoComplete="new-password" rules={rules} />
  </Field>
}
