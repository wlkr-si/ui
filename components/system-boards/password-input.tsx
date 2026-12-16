"use client"

import { PasswordInput } from "@/registry/wlkr/password-input"

const sizes = ["xs", "sm", "default", "lg"] as const
const rules = [
  { label: "8 characters or more", test: (value: string) => value.length >= 8 },
  { label: "A letter and a number", test: (value: string) => /\p{L}/u.test(value) && /\d/.test(value) },
]

export default function PasswordInputBoard() {
  return <>
    {sizes.map(size => <div key={size} className="sys-board-row">
      <code>{size}</code>
      <div>
        <PasswordInput size={size} className="w-40" aria-label="Password" placeholder="Password" />
        <PasswordInput size={size} className="w-40" aria-label="Password" defaultValue="hunter22" />
      </div>
    </div>)}
    <div className="sys-board-row">
      <code>rules</code>
      <div>
        <PasswordInput className="w-48" aria-label="New password" rules={rules} />
        <PasswordInput className="w-48" aria-label="New password" defaultValue="paper" rules={rules} />
        <PasswordInput className="w-48" aria-label="New password" defaultValue="paper2026" rules={rules} />
      </div>
    </div>
    <div className="sys-board-row">
      <code>states</code>
      <div>
        <PasswordInput className="w-48" aria-label="New password" defaultValue="paperclips" rules={rules} aria-invalid />
        <PasswordInput className="w-48" aria-label="Password" defaultValue="hunter22" disabled />
        <PasswordInput className="w-48" aria-label="Password" defaultValue="hunter22" readOnly />
      </div>
    </div>
  </>
}
