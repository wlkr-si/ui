import type { BlockMeta } from "@/lib/component-meta"

export const meta: BlockMeta = {
  name: "Signup",
  kind: "signup",
  description: "A centred sign-up form with password rules, errors and a loading state",
  height: 760,
  summary: "A centred create-account form: name, email, a password with its rules ticked off as you type, a confirmation, inline errors, a loading state and a link to sign in.",
  since: "0.32.0",
  system: true,
  dependencies: ["lucide-react"],
  components: ["alert", "button", "field", "input", "password-input"],
  files: [
    { path: "page.tsx", type: "registry:page", target: "app/signup/page.tsx" },
    { path: "signup-form.tsx", type: "registry:component", target: "app/signup/signup-form.tsx" },
  ],
}
