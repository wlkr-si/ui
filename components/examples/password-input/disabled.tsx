import { PasswordInput } from "@/registry/wlkr/password-input"

export default function PasswordInputDisabled() {
  return <PasswordInput className="w-64" aria-label="Password" defaultValue="hunter22" disabled />
}
