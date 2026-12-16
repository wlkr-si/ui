import type { BlockMeta } from "@/lib/component-meta"

export const meta: BlockMeta = {
  name: "Login",
  kind: "login",
  description: "A centred sign-in form with email, password, a reset link and a way to sign up",
  featured: true,
  height: 640,
  summary: "A centred sign-in page: email and password fields with validation, a submit button with its loading state, a forgot password link and a link to sign up.",
  since: "0.32.0",
  system: true,
  dependencies: ["lucide-react"],
  components: ["alert", "button", "field", "input", "password-input"],
  files: [
    { path: "page.tsx", type: "registry:page", target: "app/login/page.tsx" },
    { path: "login-form.tsx", type: "registry:component", target: "app/login/login-form.tsx" },
  ],
}
