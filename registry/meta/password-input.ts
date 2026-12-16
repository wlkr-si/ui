import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Password input",
  category: "basics",
  order: 6,
  description: "Takes a password, with a show button and optional rules that tick off as they are met.",
  summary: "A password field on the Input look with a show button and an optional list of rules that tick off while someone types.",
  keywords: ["password", "input", "reveal", "show", "rules", "requirements", "sign up", "sign in", "form"],
  since: "0.32.0",
  usage: `import { Field } from "@/components/wlkr/field"
import { PasswordInput } from "@/components/wlkr/password-input"

const rules = [
  { label: "8 characters or more", test: (value: string) => value.length >= 8 },
  { label: "A letter and a number", test: (value: string) => /\\p{L}/u.test(value) && /\\d/.test(value) },
]

<Field label="Password">
  <PasswordInput className="w-full" autoComplete="new-password" rules={rules} />
</Field>`,
  examples: [
    { id: "default", title: "Default", description: "Use it bare where someone signs in: the show button is the only extra." },
    { id: "rules", title: "Rules", description: "Pass rules where someone chooses a password, so they see what it needs before they submit." },
    { id: "invalid", title: "Invalid", description: "Mark the field invalid on submit and the rules still unmet turn red." },
    { id: "disabled", title: "Disabled", description: "Use `disabled` while the field is unavailable. The show button is disabled with it." },
  ],
  api: [{
    props: [
      { name: "rules", type: "PasswordRule[]", description: "Each rule is `{ label, test }`: a short phrase and a function of the value. They are listed under the field. Each one ticks off once its test passes, and the list is linked to the field with aria-describedby." },
      { name: "rulesLabel", type: "string", default: "\"The password needs\"", description: "Names the list of rules for screen readers." },
      { name: "revealLabel", type: "string", default: "\"Show password\"", description: "Accessible name of the show button. Its pressed state says whether the password shows." },
      { name: "size", type: "\"xs\" | \"sm\" | \"default\" | \"lg\"", default: "\"default\"", description: "24, 28, 32 or 36px tall on the control scale." },
      { name: "aria-invalid", type: "boolean", description: "Draws the danger wash and turns unmet rules red. Field sets it for you when it has an error." },
      { name: "value / defaultValue", type: "string", description: "Native controlled or uncontrolled value. The rules follow either." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the field sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"input\">", description: "Native input attributes and ref pass to the input, except `type` and `style`. `className` is added to the wrapper after its own classes, which win any conflict." },
    ],
  }],
  notes: [
    "Name the field with Field, `aria-label` or `aria-labelledby`. Set `autoComplete` to `current-password` to sign in or `new-password` to choose one, so password managers help.",
    "The show button is a toggle: screen readers hear \"Show password, toggle button, pressed\" while the password shows. It follows the field in the Tab order.",
    "Each rule says \"done\" or \"not yet\" to screen readers when the field is focused. Ticks do not announce on every keystroke, so the field stays quiet while typing.",
    "On touch screens the text is 16px so the page does not zoom, and the show button's hit area reaches past its icon.",
  ],
  related: ["input", "field"],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
