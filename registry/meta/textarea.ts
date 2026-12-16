import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Textarea",
  category: "basics",
  order: 10,
  description: "Collects text over multiple lines.",
  summary: "A native multiline field with four sizes, vertical resizing and an invalid state.",
  keywords: ["textarea", "form", "multiline", "text", "input"],
  since: "0.29.0",
  usage: `import { Textarea } from "@/components/wlkr/textarea"

<Textarea name="instructions" aria-label="Delivery instructions" rows={3} />`,
  examples: [
    { id: "default", title: "Default", description: "Use three rows for a short note or description." },
    { id: "xs", title: "Extra small", description: "Use the 24px control in dense table and toolbar rows." },
    { id: "sm", title: "Small", description: "Match the 28px height of compact buttons and inputs." },
    { id: "lg", title: "Large", description: "Match the 36px height of larger form controls." },
    { id: "focus", title: "Focus", description: "Click or tab into the control to see the typing focus ring." },
    { id: "invalid", title: "Invalid", description: "Add a validation message with Field when the value needs correction." },
    { id: "disabled", title: "Disabled", description: "Disable the field when editing and submitting its value are unavailable." },
    { id: "read-only", title: "Read-only", description: "Keep saved text available for selection and copying." },
  ],
  api: [
    {
      props: [
        { name: "size", type: "\"xs\" | \"sm\" | \"default\" | \"lg\"", default: "\"default\"", description: "Shares the 24, 28, 32 and 36px control scale with Input and Select." },
        { name: "rows", type: "number", default: "3", description: "Starting number of text lines. One row starts at the matching control height." },
        { name: "value / defaultValue", type: "string", description: "Controlled or initial text." },
        { name: "onChange", type: "ChangeEventHandler<HTMLTextAreaElement>", description: "Receives native edits." },
        { name: "disabled / readOnly", type: "boolean", description: "Controls whether the text can be edited." },
        { name: "aria-invalid", type: "React.AriaAttributes[\"aria-invalid\"]", description: "Highlights the border when a value needs correction." },
        { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the textarea sits: margins, width, flex and grid placement. Nothing that changes its look." },
        { name: "...props", type: "React.ComponentProps<\"textarea\">", description: "Native attributes and ref pass to the textarea, except `style`. `className` is added after the textarea's own classes, which win any conflict." },
      ],
    },
  ],
  notes: [
    "The browser provides multiline editing and vertical resizing.",
    "Use Field or an accessible name to identify the input.",
  ],
  related: ["field", "input"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
