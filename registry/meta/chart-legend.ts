import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Chart Legend",
  category: "data",
  description: "Identify chart series by name, colour and shape. Hover or focus a series to bring it forward.",
  summary: "A wrapping series key that coordinates emphasis with a line chart in the same card.",
  keywords: ["chart", "legend", "series", "shape", "highlight"],
  since: "0.29.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { ChartLegend } from "@/components/wlkr/chart-legend"

<ChartLegend series={[
  { id: "organic", label: "Organic", color: 1 },
  { id: "referral", label: "Referral", color: 2 },
]} />`,
  examples: [
    { id: "standalone", title: "Series key", description: "Assign a colour when the visible series may change order." },
    { id: "with-plot", title: "With a plot", description: "Pass the same series to the legend and plot inside a Chart Card." },
  ],
  api: [{ props: [
    { name: "series", type: "readonly ChartLegendSeries[]", description: "Each series has an id, label and optional colour from 1 to 8." },
    { name: "aria-label", type: "string", default: '"Series"', description: "Accessible name for the legend." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the legend sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"ul\">", description: "Native list props pass through, except `style` and `children`. `className` is added after the legend's own classes, which win any conflict." },
  ] }],
  notes: ["Use a legend with two or more series. Group excess series before assigning the eight chart colours."],
  related: ["chart-card", "line-chart"],
}
