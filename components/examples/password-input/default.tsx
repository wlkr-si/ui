import { PasswordInput } from "@/registry/wlkr/password-input"

export default function PasswordInputDefault() {
  return <PasswordInput className="w-64" aria-label="Password" autoComplete="current-password" placeholder="Password" />
}
