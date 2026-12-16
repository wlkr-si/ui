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
const links = { login: "#login", terms: "#terms" }

/** What a new password needs. The same rules are listed under the field and checked on submit. */
const rules = [
  { label: "8 characters or more", test: (value: string) => [...value].length >= 8 },
  { label: "At least one letter and one number", test: (value: string) => /\p{L}/u.test(value) && /\p{N}/u.test(value) },
  { label: "No spaces at the start or end", test: (value: string) => value.length > 0 && value === value.trim() },
]

type Values = { name: string; email: string; password: string; confirm: string }
type Errors = Partial<Record<keyof Values, string>>
type Status = "idle" | "submitting" | "created"

const empty: Values = { name: "", email: "", password: "", confirm: "" }
const order: (keyof Values)[] = ["name", "email", "password", "confirm"]

function check(values: Values): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = "Enter your name."
  if (!values.email.trim()) errors.email = "Enter your email address."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a full email address, like name@example.com."
  if (!values.password) errors.password = "Choose a password."
  else if (!rules.every(rule => rule.test(values.password))) errors.password = "Meet every rule above to continue."
  if (!values.confirm) errors.confirm = "Type the password again."
  else if (values.confirm !== values.password) errors.confirm = "The passwords do not match."
  return errors
}

// Stands in for your sign-up request. Replace it with a call to your auth provider.
const createAccount = () => new Promise(resolve => setTimeout(resolve, 1600))

export function SignupForm() {
  const [values, setValues] = React.useState<Values>(empty)
  const [errors, setErrors] = React.useState<Errors>({})
  const [status, setStatus] = React.useState<Status>("idle")
  const done = React.useRef<HTMLHeadingElement>(null)
  const busy = status === "submitting"

  React.useEffect(() => { if (status === "created") done.current?.focus() }, [status])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const found = check(values)
    setErrors(found)
    const first = order.find(key => found[key])
    const control = first && event.currentTarget.elements.namedItem(first)
    if (control instanceof HTMLInputElement) return control.focus()
    setStatus("submitting")
    await createAccount()
    setStatus("created")
  }

  // Typing into a field clears its error. Confirm follows the password, so a fixed password clears a mismatch too.
  const change = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value
    setValues(current => ({ ...current, [key]: value }))
    setErrors(current => {
      const next = { ...current, [key]: undefined }
      if (key === "password" && current.confirm && values.confirm === value) next.confirm = undefined
      return next
    })
  }

  const register = (key: keyof Values) => ({
    name: key,
    value: values[key],
    onChange: change(key),
    readOnly: busy,
    required: true,
    size: "lg" as const,
    className: "w-full",
  })

  function startOver() {
    setValues(empty)
    setErrors({})
    setStatus("idle")
  }

  return <div className="flex flex-col gap-(--wlkr-space-8) w-full max-w-(--wlkr-layout-form-w)">
    <a href={product.href} className="flex items-center gap-(--wlkr-space-2) text-(length:--wlkr-text-md) font-(weight:--wlkr-weight-semibold) text-(--wlkr-content-primary)">
      <Wind aria-hidden="true" className="size-(--wlkr-control-icon-lg)" />
      {product.name}
    </a>

    {status === "created"
      ? <div className="flex flex-col gap-(--wlkr-space-5)">
        <div className="flex flex-col gap-(--wlkr-space-2)">
          <h1 ref={done} tabIndex={-1} className="text-(length:--wlkr-text-2xl) font-(weight:--wlkr-weight-semibold) text-(--wlkr-content-primary)">Check your inbox</h1>
          <p className="text-(length:--wlkr-text-md) text-(--wlkr-content-secondary)">We sent a link to confirm your address. Open it to finish setting up your account.</p>
        </div>
        <Alert tone="success" title="Account created">{values.email.trim()}</Alert>
        <Button variant="secondary" size="lg" className="w-full" onClick={startOver}>Start again</Button>
      </div>
      : <>
        <div className="flex flex-col gap-(--wlkr-space-2)">
          <h1 className="text-(length:--wlkr-text-2xl) font-(weight:--wlkr-weight-semibold) text-(--wlkr-content-primary)">Create your account</h1>
          <p className="text-(length:--wlkr-text-md) text-(--wlkr-content-secondary)">You need a name, an email and a password.</p>
        </div>

        <form noValidate onSubmit={submit} aria-busy={busy || undefined} className="flex flex-col gap-(--wlkr-space-5)">
          <Field label="Name" error={errors.name} className="w-full">
            <Input {...register("name")} autoComplete="name" placeholder="Ada Lovelace" />
          </Field>
          <Field label="Email" error={errors.email} className="w-full">
            <Input {...register("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="name@example.com" />
          </Field>
          <Field label="Password" error={errors.password} className="w-full">
            <PasswordInput {...register("password")} autoComplete="new-password" placeholder="Choose a password" rules={rules} />
          </Field>
          <Field label="Confirm password" error={errors.confirm} className="w-full">
            <PasswordInput {...register("confirm")} autoComplete="new-password" placeholder="Type it again" revealLabel="Show confirmed password" />
          </Field>
          <Button type="submit" size="lg" className="w-full" loading={busy}>Create account</Button>
          <p role="status" className="sr-only">{busy ? "Creating your account…" : ""}</p>
        </form>
      </>}

    <p className="flex flex-wrap items-center justify-center gap-(--wlkr-space-1) text-(length:--wlkr-text-sm) text-(--wlkr-content-secondary)">
      Already have an account?
      <Button variant="link" size="sm" asChild><a href={links.login}>Sign in</a></Button>
    </p>
  </div>
}
