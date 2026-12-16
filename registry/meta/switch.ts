import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Switch",
  category: "basics",
  order: 9,
  description: "Turns a setting on or off.",
  summary: "An on and off control with four sizes on the shared control scale.",
  keywords: ["toggle", "form", "preference", "setting"],
  since: "0.29.0",
  usage: `import { Switch } from "@/components/wlkr/switch"

<Switch name="email" defaultChecked>Email notifications</Switch>`,
  examples: [
    { id: "default", title: "Off", description: "Start off when the preference is initially disabled." },
    { id: "checked", title: "On", description: "Use the on state for a preference that is enabled." },
    { id: "xs", title: "Extra small", description: "Use the 24px control in dense table and toolbar rows." },
    { id: "sm", title: "Small", description: "Match the 28px height of compact buttons and inputs." },
    { id: "lg", title: "Large", description: "Match the 36px height of larger form controls." },
    { id: "focus", title: "Focus", description: "Tab to the control, then press Space to change its state." },
    { id: "invalid", title: "Invalid", description: "Mark the value invalid when the form needs it to change." },
    { id: "disabled", title: "Disabled", description: "Disable the control when its value cannot change." },
  ],
  api: [
    {
      props: [
        { name: "size", type: "\"xs\" | \"sm\" | \"default\" | \"lg\"", default: "\"default\"", description: "Shares the 24, 28, 32 and 36px control scale with Input and Select." },
        { name: "checked / defaultChecked", type: "boolean", description: "Sets the controlled or initial state." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Receives the next state when the control is activated." },
        { name: "children", type: "ReactNode", description: "Visible label. Supply an accessible name if you omit it." },
        { name: "name / value", type: "string", description: "Name and value included when the checked control is submitted with a form." },
        { name: "disabled / required", type: "boolean", description: "Uses native form disabled and required behavior." },
        { name: "aria-invalid", type: "React.AriaAttributes[\"aria-invalid\"]", description: "Highlights the border when a value needs correction." },
        { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the switch sits: margins, width, flex and grid placement. Nothing that changes its look." },
        { name: "...props", type: "React.ComponentProps<typeof SwitchPrimitive.Root>", description: "Radix Switch props and ref pass through, except `asChild` and `style`. `className` is added after the switch's own classes, which win any conflict." },
      ],
    },
  ],
  notes: [
    "Use Space to toggle the focused control. A visible label or an accessible name is required.",
    "Use a Field when you need to associate a hint or validation message.",
  ],
  related: ["field", "radio-group", "checkbox"],
  dependencies: ["radix-ui", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
