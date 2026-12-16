import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Bar Chart",
  category: "data",
  description: "Compare amounts across categories or periods with vertical bars.",
  summary: "A responsive SVG bar chart with single or grouped series, a hover and keyboard readout and a table for screen readers.",
  keywords: ["chart", "bar", "column", "grouped", "svg", "data", "comparison"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { BarChart } from "@/components/wlkr/bar-chart"

<BarChart
  label="Deploys this week"
  data={[
    { label: "Mon", value: 12 },
    { label: "Tue", value: 18 },
    { label: "Wed", value: 9 },
  ]}
/>`,
  examples: [
    { id: "single", title: "Single series", description: "Use one series when each bar answers the same question for a different category." },
    { id: "grouped", title: "Grouped series", description: "Group bars to compare two or three series inside each period." },
    { id: "formatted", title: "Formatted values", description: "Format the readout and the ticks when the numbers are money, time or percentages." },
    { id: "dense", title: "Many bars", description: "Use a long run of bars for daily counts; the labels thin out to stay readable." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the chart for assistive technology and captions the hidden table." },
    { name: "data", type: "{ label: string; value: number }[]", description: "One bar per item. Use this or series with labels." },
    { name: "series", type: "{ name: string; values: number[] }[]", description: "Grouped bars: one series per colour, one value per label." },
    { name: "labels", type: "string[]", description: "The group labels along the axis when series is used." },
    { name: "height", type: "number", default: "220", description: "Chart height in pixels. The width follows the container." },
    { name: "formatValue", type: "(value: number) => string", description: "Formats values in the readout and the hidden table." },
    { name: "formatTick", type: "(value: number) => string", description: "Formats the axis ticks. Compact numbers by default." },
    { name: "hideLegend", type: "boolean", description: "Hides the series legend under a grouped chart." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the chart sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props pass through to the root, except `style` and `children`. `className` is added after the chart's own classes, which win any conflict." },
  ] }],
  notes: [
    "Focus the chart and use the left and right arrow keys to step through the bars; Home and End jump to the ends and Escape clears the readout.",
    "Every value is also in a visually hidden table, and the current readout is announced politely.",
    "Bars grow from the baseline once on mount and appear at full height under reduced motion.",
    "Values below zero are drawn as zero. Series colours repeat after the eighth.",
  ],
  related: ["line-chart", "ranked-bars", "donut-chart", "chart-card"],
}
