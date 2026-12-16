"use client"

import * as React from "react"
import { Wind } from "lucide-react"
import { Alert } from "@/registry/wlkr/alert"
import { Button } from "@/registry/wlkr/button"
import { Field } from "@/registry/wlkr/field"
import { Input } from "@/registry/wlkr/input"
import { PasswordInput } from "@/registry/wlkr/password-input"

/** Sample copy and addresses. Point the links at your own pages. */
const product = { name: "Northwind", href: "/" }
const links = { forgot: "#forgot-password", signup: "#signup" }

type Errors = { email?: string; password?: string }
type Status = "idle" | "submitting" | "signed-in"

function check(email: string, password: string): Errors {
  const errors: Errors = {}
  if (!email) errors.email = "Enter your email address."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a full email address, like name@example.com."
  if (!password) errors.password = "Enter your password."
  return errors
}

// Stands in for your sign-in request. Replace it with a call to your auth provider.
const signIn = () => new Promise(resolve => setTimeout(resolve, 1400))

export function LoginForm() {
  const [errors, setErrors] = React.useState<Errors>({})
  const [status, setStatus] = React.useState<Status>("idle")
  const [account, setAccount] = React.useState("")
  const email = React.useRef<HTMLInputElement>(null)
  const password = React.useRef<HTMLInputElement>(null)
  const next = React.useRef<HTMLButtonElement>(null)
  const returning = React.useRef(false)
  const busy = status === "submitting"

  // The submit button leaves with the form, so focus moves to what replaced it, and back to the email field on return.
  React.useEffect(() => {
    if (status === "signed-in") next.current?.focus()
    if (status === "idle" && returning.current) { returning.current = false; email.current?.focus() }
  }, [status])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const values = new FormData(event.currentTarget)
    const address = String(values.get("email") ?? "").trim()
    const found = check(address, String(values.get("password") ?? ""))
    setErrors(found)
    if (found.email) return email.current?.focus()
    if (found.password) return password.current?.focus()
    setStatus("submitting")
    await signIn()
    setAccount(address)
    setStatus("signed-in")
  }

  const clear = (field: keyof Errors) => () => {
    if (errors[field]) setErrors(current => ({ ...current, [field]: undefined }))
  }

  return <div className="flex flex-col gap-(--wlkr-space-8) w-full max-w-(--wlkr-layout-form-w)">
    <a href={product.href} className="flex items-center gap-(--wlkr-space-2) text-(length:--wlkr-text-md) font-(weight:--wlkr-weight-semibold) text-(--wlkr-content-primary)">
      <Wind aria-hidden="true" className="shrink-0 size-(--wlkr-control-icon-lg)" />
      {product.name}
    </a>

    <div className="flex flex-col gap-(--wlkr-space-2)">
      <h1 className="text-(length:--wlkr-text-2xl) font-(weight:--wlkr-weight-semibold) text-(--wlkr-content-primary)">Sign in</h1>
      <p className="text-(length:--wlkr-text-md) text-(--wlkr-content-secondary)">Use the email address and password for your account.</p>
    </div>

    {status === "signed-in"
      ? <div className="flex flex-col gap-(--wlkr-space-5)">
        <Alert tone="success" title="You are signed in" aria-live="off">{account}</Alert>
        <Button ref={next} variant="secondary" size="lg" className="w-full" onClick={() => { returning.current = true; setStatus("idle") }}>Use another account</Button>
      </div>
      : <form noValidate onSubmit={submit} aria-busy={busy || undefined} className="flex flex-col gap-(--wlkr-space-5)">
        <Field label="Email" error={errors.email} className="w-full">
          <Input
            ref={email}
            className="w-full"
            size="lg"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="name@example.com"
            defaultValue={account}
            readOnly={busy}
            required
            onChange={clear("email")}
          />
        </Field>
        <Field
          label="Password"
          error={errors.password}
          className="w-full"
          action={<Button variant="link" size="sm" asChild><a href={links.forgot}>Forgot password?</a></Button>}
        >
          <PasswordInput
            ref={password}
            className="w-full"
            size="lg"
            name="password"
            autoComplete="current-password"
            placeholder="Your password"
            readOnly={busy}
            required
            onChange={clear("password")}
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" loading={busy}>Sign in</Button>
      </form>}

    <p role="status" className="sr-only">{busy ? "Signing in…" : status === "signed-in" ? `Signed in as ${account}.` : ""}</p>

    <p className="flex flex-wrap items-center justify-center gap-(--wlkr-space-1) text-(length:--wlkr-text-sm) text-(--wlkr-content-secondary)">
      New to {product.name}?
      <Button variant="link" size="sm" asChild><a href={links.signup}>Create an account</a></Button>
    </p>
  </div>
}
