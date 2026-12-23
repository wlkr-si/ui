import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Bar Chart",
  category: "data",
  description: "Compare amounts across categories or periods with bars, upright or sideways.",
  summary: "A responsive bar chart, upright or sideways, with single or grouped series, a hover and keyboard readout and a table for screen readers.",
  keywords: ["chart", "bar", "column", "horizontal", "grouped", "svg", "data", "comparison"],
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
    { id: "sideways", title: "Sideways", description: "Turn the chart on its side when the names are long or there are many of them. Set orientation to auto to turn only when the labels stop fitting." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the chart for assistive technology and captions the hidden table." },
    { name: "data", type: "{ label: string; value: number }[]", description: "One bar per item. Use this or series with labels." },
    { name: "series", type: "{ name: string; values: number[] }[]", description: "Grouped bars: one series per colour, one value per label." },
    { name: "labels", type: "string[]", description: "The group labels along the axis when series is used." },
    { name: "orientation", type: "\"vertical\" | \"horizontal\" | \"auto\"", default: "\"vertical\"", description: "Vertical stands the bars upright. Horizontal gives each label its own row. Auto stays upright while every label fits the chart's width and turns sideways when one would be skipped or collide." },
    { name: "max", type: "number", description: "Fixes the top of the scale, such as 100 for a score. A larger value fills the bar to that limit and still reads out in full. Ignored unless it is a finite number above zero." },
    { name: "height", type: "number", default: "220", description: "Height in pixels of an upright chart. A sideways chart ignores it and is as tall as its rows need, one per label. The width follows the container." },
    { name: "formatValue", type: "(value: number) => string", description: "Formats values in the readout, the hidden table and the sideways rows." },
    { name: "formatTick", type: "(value: number) => string", description: "Formats the axis ticks of an upright chart. Compact numbers by default. A sideways chart has no ticks." },
    { name: "hideLegend", type: "boolean", description: "Hides the series legend of a grouped chart. It sits under an upright chart and above a sideways one." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the chart sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props pass through to the root, except `style` and `children`. `className` is added after the chart's own classes, which win any conflict." },
  ] }],
  notes: [
    "Focus the chart and use the left and right arrow keys to step through the bars; Home and End jump to the ends and Escape clears the readout. Sideways, the up and down arrows move between rows.",
    "Sideways, every name is written in full and every bar shows its value, in the order you give them. From 480px of chart width the name sits beside its bars; below that it sits above them. A tap picks a row and a swipe still scrolls the page.",
    "Auto measures the chart, not the screen, and turns upright again only with 24px to spare, so it never flips back and forth. Before a server-rendered page hydrates it guesses from the length of the labels, assuming a 480px chart, so it can turn once as the page loads.",
    "Every value is also in a visually hidden table, and the current readout is announced politely.",
    "Bars grow from the baseline once on mount and appear at full height under reduced motion.",
    "Values below zero are drawn as zero. Series colours repeat after the eighth.",
  ],
  related: ["line-chart", "ranked-bars", "donut-chart", "chart-card"],
}
