"use client"

import { PasswordInput } from "@/registry/wlkr/password-input"

const rules = [
  { label: "8 characters or more", test: (value: string) => value.length >= 8 },
  { label: "A letter and a number", test: (value: string) => /\p{L}/u.test(value) && /\d/.test(value) },
]

export default function PasswordInputInvalid() {
  return <PasswordInput className="w-64" aria-label="New password" autoComplete="new-password" defaultValue="paperclips" rules={rules} aria-invalid />
}
