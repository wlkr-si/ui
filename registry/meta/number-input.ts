import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Number Input",
  category: "inputs",
  description: "Type a number or step it. The minus and plus buttons sit inside the same outline as the field.",
  summary: "A numeric field with joined stepper buttons, limits, hold to repeat and optional prefix or suffix text.",
  keywords: ["number", "stepper", "quantity", "spinbutton", "counter", "numeric", "input"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { NumberInput } from "@/components/wlkr/number-input"

<NumberInput aria-label="Seats" defaultValue={12} min={1} max={250} />`,
  examples: [
    { id: "basic", title: "Basic", description: "Use it for a small whole number that people adjust by a few steps, such as seats on a plan." },
    { id: "affixes", title: "Prefix and suffix", description: "Add a currency sign or a unit when the number means nothing without it." },
    { id: "sizes", title: "Sizes", description: "Match the height of the controls in the same row." },
    { id: "states", title: "States", description: "Disable the field while a value is locked, and mark it invalid when it breaks a rule." },
  ],
  api: [{ props: [
    { name: "value", type: "number | null", description: "The controlled value. Null is an empty field." },
    { name: "defaultValue", type: "number | null", default: "null", description: "The starting value when uncontrolled." },
    { name: "onValueChange", type: "(value: number | null) => void", description: "Called when typing, stepping or clamping changes the value." },
    { name: "min", type: "number", description: "The lowest allowed value. The minus button stops here." },
    { name: "max", type: "number", description: "The highest allowed value. The plus button stops here." },
    { name: "step", type: "number", default: "1", description: "How far one press or arrow key moves the value. Its decimals set the rounding." },
    { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "Matches the corresponding control height." },
    { name: "prefix", type: "string", description: "Short text before the number, such as a currency sign." },
    { name: "suffix", type: "string", description: "Short text after the number, such as a unit." },
    { name: "decrementLabel", type: "string", default: '"Decrease"', description: "Accessible name of the minus button." },
    { name: "incrementLabel", type: "string", default: '"Increase"', description: "Accessible name of the plus button." },
    { name: "aria-invalid", type: "boolean", description: "Marks the value as invalid and turns the outline to the danger colour." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the control sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "className", type: "string", description: "Added to the outlined control after its own classes, which win any conflict. Every other native input prop except `style`, including ref, reaches the input." },
  ] }],
  notes: [
    "Arrow Up and Arrow Down step the value. Hold Shift, or use Page Up and Page Down, to move ten steps. Home and End jump to the limits when they are set.",
    "Holding a stepper button repeats the step until the limit is reached or the press ends.",
    "Typing is never interrupted: the value is clamped to the limits and rounded to the step's decimals when the field loses focus.",
    "The field is a text input with the spinbutton role and a decimal keyboard, so it has no native spinner and no scroll-wheel changes.",
    "Give it a name with a label element or aria-label. The prefix and suffix are read as part of the value.",
  ],
  related: ["input", "field", "select"],
}
