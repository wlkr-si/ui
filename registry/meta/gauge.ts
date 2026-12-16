import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Gauge",
  category: "data",
  description: "A half-circle meter for one reading against its range.",
  summary: "A half-arc SVG meter with a mono value, a label, range ends, four tones and three sizes.",
  keywords: ["gauge", "meter", "arc", "usage", "quota", "capacity", "dial"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Gauge } from "@/components/wlkr/gauge"

<Gauge label="Storage" value={68} />

<Gauge label="Memory" value={6.4} max={8} format={v => \`\${v} GB\`} tone="warning" />`,
  examples: [
    { id: "default", title: "Percentage", description: "Use the default range for a share of a whole, such as storage used." },
    { id: "tones", title: "Tones", description: "Set the tone when the reading itself is good news, a warning or a problem." },
    { id: "range", title: "Custom range", description: "Pass min, max and format when the reading has its own unit." },
    { id: "sizes", title: "Sizes", description: "Small sits in a tile, large leads a page." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the reading, shown under the value." },
    { name: "value", type: "number", description: "The reading. Kept within min and max." },
    { name: "min", type: "number", default: "0", description: "Start of the range." },
    { name: "max", type: "number", default: "100", description: "End of the range." },
    { name: "format", type: "(value: number) => string", default: "percent for 0 to 100", description: "Formats the value and the range ends." },
    { name: "tone", type: '"neutral" | "success" | "warning" | "danger"', default: '"neutral"', description: "Colours the arc." },
    { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Width of the dial." },
    { name: "hideRange", type: "boolean", description: "Drops the two range ends under the arc." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the gauge sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style`. `className` is added after the gauge's own classes, which win any conflict." },
  ] }],
  notes: ["It uses role=\"meter\" with the formatted value as its value text.", "The arc eases to a new reading, and jumps there under reduced motion."],
  related: ["ring-meter", "progress", "stat"],
}
