import type { Metadata, Viewport } from "next"
import { SignupForm } from "./signup-form"

export const metadata: Metadata = { title: "Create an account" }

// The keyboard shrinks the page on phones, so the form moves up with it instead of under it.
export const viewport: Viewport = { interactiveWidget: "resizes-content" }

export default function SignupPage() {
  return <main className="flex min-h-dvh items-center justify-center p-(--wlkr-layout-gutter) bg-(--wlkr-surface-page)">
    <SignupForm />
  </main>
}
