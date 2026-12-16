import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Radio Group",
  category: "basics",
  order: 8,
  description: "Chooses one option from a visible set.",
  summary: "A single-selection radio group with four sizes, horizontal and vertical layouts, and arrow-key navigation.",
  keywords: ["radio", "form", "selection", "keyboard"],
  since: "0.29.0",
  usage: `import { RadioGroup, RadioGroupItem } from "@/components/wlkr/radio-group"

<RadioGroup aria-label="Delivery method" defaultValue="standard">
    <RadioGroupItem value="standard">Standard</RadioGroupItem>
    <RadioGroupItem value="express">Express</RadioGroupItem>
  </RadioGroup>`,
  examples: [
    { id: "default", title: "Vertical", description: "Stack a short set of choices so their labels are easy to compare." },
    { id: "horizontal", title: "Horizontal", description: "Use a horizontal row for short labels that fit side by side." },
    { id: "unselected", title: "No selection", description: "Omit the starting value when a person needs to make an explicit choice." },
    { id: "xs", title: "Extra small", description: "Use the 24px control in dense table and toolbar rows." },
    { id: "sm", title: "Small", description: "Match the 28px height of compact buttons and inputs." },
    { id: "lg", title: "Large", description: "Match the 36px height of larger form controls." },
    { id: "focus", title: "Focus", description: "Tab into the group and use the arrow keys to move through the choices." },
    { id: "invalid", title: "Invalid", description: "Mark the group invalid when a required selection is missing." },
    { id: "disabled", title: "Disabled option", description: "Disable an individual choice when it is unavailable." },
  ],
  api: [
    {
      title: "RadioGroup",
      props: [
        { name: "size", type: "\"xs\" | \"sm\" | \"default\" | \"lg\"", default: "\"default\"", description: "Shares the 24, 28, 32 and 36px control scale with Input and Select." },
        { name: "value / defaultValue", type: "string", description: "Controlled or initial selection. The value matches a RadioGroupItem." },
        { name: "onValueChange", type: "(value: string) => void", description: "Receives the newly selected option." },
        { name: "orientation", type: "\"vertical\" | \"horizontal\"", default: "\"vertical\"", description: "Sets the layout and the arrow keys used for navigation." },
        { name: "name", type: "string", description: "Name submitted with the selected value in a form." },
        { name: "disabled / required", type: "boolean", description: "Applies to all choices in the group." },
        { name: "aria-invalid", type: "React.AriaAttributes[\"aria-invalid\"]", description: "Highlights the border when a value needs correction." },
        { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the group sits: margins, width, flex and grid placement. Nothing that changes its look." },
        { name: "...props", type: "React.ComponentProps<typeof RadioGroupPrimitive.Root>", description: "Radix RadioGroup props and ref pass through, except `asChild` and `style`. `className` is added after the group's own classes, which win any conflict." },
      ],
    },
    {
      title: "RadioGroupItem",
      props: [
        { name: "value", type: "string", description: "Unique value within the group. Required." },
        { name: "children", type: "ReactNode", description: "Visible label for the choice." },
        { name: "disabled", type: "boolean", description: "Makes this choice unavailable." },
        { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the choice sits: margins, width, flex and grid placement." },
      ],
    },
  ],
  notes: [
    "Name the group with Field, aria-label or aria-labelledby.",
    "Tab stops at the current choice. The arrow keys move focus and change the selection.",
  ],
  related: ["field", "select", "checkbox"],
  dependencies: ["radix-ui", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
