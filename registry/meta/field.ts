import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Field",
  category: "basics",
  order: 11,
  description: "Pairs a form control with its label, hint or validation error.",
  summary: "A form wrapper that connects a control to its label, optional hint and validation message.",
  keywords: ["field", "form", "label", "hint", "error", "validation", "accessibility"],
  since: "0.29.0",
  usage: `import { Field } from "@/components/wlkr/field"
import { Input } from "@/components/wlkr/input"

<Field label="Email address" error="Enter a complete email address.">
  <Input name="email" type="email" defaultValue="alex@" />
</Field>`,
  examples: [
    { id: "default", title: "Label", description: "Use a visible label to name a control even when its value is blank." },
    { id: "hint", title: "Hint", description: "Describe a required format before someone enters the value." },
    { id: "error", title: "Error", description: "Tell someone how to correct their entry. The control is marked invalid automatically." },
    { id: "action", title: "Action", description: "Set a link beside the label, such as a way to reset a forgotten password. It stays outside the label, so the label still focuses its control." },
    { id: "multiline", title: "Multiline control", description: "Use the same label wrapper with a textarea or another form control." },
  ],
  api: [
    {
      props: [
        { name: "label", type: "ReactNode", description: "Visible control name. Required." },
        { name: "hint", type: "ReactNode", description: "Optional guidance linked to the control." },
        { name: "error", type: "ReactNode", description: "Optional validation message linked to the control, which is also marked invalid." },
        { name: "action", type: "ReactNode", description: "Optional link or small action beside the label, usually a link-variant Button at size sm." },
        { name: "children", type: "ReactElement", description: "Single control that accepts and forwards its id and ARIA attributes." },
        { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the field sits: margins, width, flex and grid placement. Nothing that changes its look." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native attributes for the field wrapper, except `style`. `className` is added after the field's own classes, which win any conflict." },
      ],
    },
  ],
  notes: [
    "Field reuses a control’s existing id or creates one, and adds the hint and error to any existing aria-describedby references.",
    "Place links and actions beside the label so clicking the label can focus its control.",
  ],
  related: ["input", "select", "textarea", "checkbox", "radio-group", "switch"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
