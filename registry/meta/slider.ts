import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Slider",
  category: "inputs",
  description: "Pick a number along a range when the rough position matters more than the exact figure.",
  summary: "A single-thumb range control on a native input, with a filled track, optional label and value readout, and four control sizes.",
  keywords: ["slider", "range", "input", "volume", "amount", "threshold"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Slider } from "@/components/wlkr/slider"

<Slider label="Seats" defaultValue={12} min={1} max={50} showValue />`,
  examples: [
    { id: "labelled", title: "Label and value", description: "Show the label and readout when the slider stands on its own in a form." },
    { id: "format", title: "Formatted value", description: "Format the readout when the number is money, a percentage or a duration." },
    { id: "sizes", title: "Sizes", description: "Match the height of the controls beside the slider." },
    { id: "controlled", title: "Controlled", description: "Hold the value in state when other parts of the page depend on it." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Visible label tied to the input. Without it, pass aria-label." },
    { name: "showValue", type: "boolean", description: "Shows the current value at the end of the label row." },
    { name: "format", type: "(value: number) => string", description: "Formats the readout and the value announced by screen readers." },
    { name: "value", type: "number", description: "The value when controlled." },
    { name: "defaultValue", type: "number", default: "min", description: "The starting value when uncontrolled." },
    { name: "onValueChange", type: "(value: number) => void", description: "Called with the new number as the thumb moves." },
    { name: "min", type: "number", default: "0", description: "The lowest value." },
    { name: "max", type: "number", default: "100", description: "The highest value." },
    { name: "step", type: "number", default: "1", description: "The distance between allowed values." },
    { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "Matches the corresponding control height." },
    { name: "disabled", type: "boolean", description: "Dims the slider and stops it from changing." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the slider sits: margins, width, flex and grid placement. Nothing that changes its look." },
  ] }],
  notes: [
    "It is a native range input, so arrow keys, Home, End, Page Up and Page Down work, and it submits with forms by name.",
    "Native props, the ref and aria attributes pass to the input, except `style`. `className` lands on the wrapper, after the slider's own classes, which win any conflict.",
    "The thumb stops growing on hover and press under reduced motion.",
  ],
  related: ["progress","input","field","switch","segmented"],
}
