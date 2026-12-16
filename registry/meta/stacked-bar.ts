import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Stacked bar",
  category: "data",
  description: "One bar split into its parts, with a legend that gives each part's value and share.",
  summary: "A part-to-whole bar in the chart palette with a value and percentage legend.",
  keywords: ["stacked", "bar", "breakdown", "share", "storage", "part to whole", "chart"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { StackedBar } from "@/components/wlkr/stacked-bar"

<StackedBar
  label="Storage"
  segments={[
    { name: "Recordings", value: 42 },
    { name: "Scores", value: 18 },
    { name: "Backups", value: 9 },
  ]}
  total={100}
  format={v => \`\${v} GB\`}
/>`,
  examples: [
    { id: "default", title: "Breakdown", description: "Use it when the parts add up to the whole, such as traffic by source." },
    { id: "total", title: "Against a limit", description: "Pass a total to leave the unused part of the track empty, as with a storage quota." },
    { id: "bar-only", title: "Bar only", description: "Hide the legend when a table beside it already gives the values." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the bar for assistive technology." },
    { name: "segments", type: "{ name: string; value: number }[]", description: "The parts, in order. Each takes the next chart colour." },
    { name: "total", type: "number", default: "sum of segments", description: "The whole. A larger total leaves the rest of the track empty." },
    { name: "format", type: "(value: number) => string", description: "Formats the values in the legend." },
    { name: "hideLegend", type: "boolean", description: "Shows the bar alone." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the bar sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: 'React.ComponentProps<"div">', description: "Native div props and ref pass through, except `style`. `className` is added after the bar's own classes, which win any conflict." },
  ] }],
  notes: ["The bar reads out every part and its share as one image label; the legend is a plain list.", "Past eight parts the colours repeat, so group the smallest into Other.", "The bar wipes in once, and not at all under reduced motion."],
  related: ["ranked-bars", "progress", "chart-legend"],
}
