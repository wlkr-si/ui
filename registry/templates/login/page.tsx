import type { Metadata, Viewport } from "next"
import { LoginForm } from "./login-form"

export const metadata: Metadata = { title: "Sign in" }

// The keyboard shrinks the page on phones, so the centred form moves up with it instead of under it.
export const viewport: Viewport = { interactiveWidget: "resizes-content" }

export default function LoginPage() {
  return <main className="flex min-h-dvh items-center justify-center p-(--wlkr-layout-gutter) bg-(--wlkr-surface-page)">
    <LoginForm />
  </main>
}
