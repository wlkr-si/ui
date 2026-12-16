import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Donut Chart",
  category: "data",
  description: "Show how a total splits into a few parts, with the total in the centre.",
  summary: "An SVG donut chart with a centre readout, a legend with values and percentages, and hover and keyboard focus per segment.",
  keywords: ["chart", "donut", "pie", "ring", "share", "breakdown", "svg", "data"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { DonutChart } from "@/components/wlkr/donut-chart"

<DonutChart
  label="Storage by type"
  data={[
    { label: "Images", value: 42 },
    { label: "Video", value: 31 },
    { label: "Documents", value: 18 },
  ]}
/>`,
  examples: [
    { id: "basic", title: "Basic", description: "Use a donut when a handful of parts add up to one meaningful total." },
    { id: "formatted", title: "Formatted values", description: "Format values and rename the centre label when the total is money or time." },
    { id: "compact", title: "Compact", description: "Hide the legend and shrink the ring when the parts are listed elsewhere on the page." },
    { id: "thickness", title: "Ring thickness", description: "Set `thickness` and `activeThickness` to make the ring lighter or heavier." },
  ],
  api: [
    { props: [
      { name: "label", type: "string", description: "Names the chart for assistive technology." },
      { name: "data", type: "{ label: string; value: number }[]", description: "One segment per item, drawn clockwise from the top." },
      { name: "centerLabel", type: "string", default: '"Total"', description: "The caption under the total in the centre." },
      { name: "diameter", type: "number", default: "160", description: "Ring diameter in pixels." },
      { name: "thickness", type: "number", default: "14", description: "Ring thickness at rest, in pixels." },
      { name: "activeThickness", type: "number", default: "18", description: "Thickness of the hovered or focused segment, in pixels. Keep it at or under 20." },
      { name: "formatValue", type: "(value: number) => string", description: "Formats the centre readout and the legend values." },
      { name: "hideLegend", type: "boolean", description: "Hides the legend. Keep the names and values visible somewhere nearby." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the chart sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props pass through to the root, except `style` and `children`. `className` is added after the chart's own classes, which win any conflict." },
    ] },
  ],
  notes: [
    "Focus the ring and use the left and right arrow keys to move between segments; the centre shows the current one and it is announced politely.",
    "The legend carries each name, value and share, so colour is never the only cue.",
    "Segments sweep in once on mount and appear complete under reduced motion.",
    "Values at or below zero are left out of the ring. Colours repeat after the eighth segment, so group small parts into one.",
  ],
  related: ["bar-chart", "ranked-bars", "chart-card", "progress"],
}
