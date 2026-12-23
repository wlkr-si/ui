import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Chart Legend",
  category: "data",
  description: "Identify chart series by name, colour and shape. Hover or focus a series to bring it forward, or click to filter.",
  summary: "A wrapping series key that coordinates emphasis with a line or bar chart in the same card and can filter it.",
  keywords: ["chart", "legend", "series", "shape", "highlight", "filter"],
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
    { name: "series", type: "readonly ChartLegendSeries[]", description: "Each series has an id and a label, and optionally a colour and a mark. A colour is a chart colour from 1 to 8 or any CSS colour. A mark is an SVG path in a 16 by 16 box, or SVG elements drawn in that box in currentColor. A numbered colour brings its own shape." },
    { name: "selected", type: "readonly string[]", default: "[]", description: "The ids the chart is filtered to. Empty means everything is shown. You hold it and filter your own data with it." },
    { name: "onSelectedChange", type: "(ids: string[]) => void", description: "Turns each entry into a toggle button and adds Show all while something is selected. Without it the legend only highlights." },
    { name: "aria-label", type: "string", default: '"Series"', description: "Accessible name for the legend." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the legend sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"ul\">", description: "Native list props pass through, except `style` and `children`. `className` is added after the legend's own classes, which win any conflict." },
  ] }],
  notes: [
    "Use a legend with two or more series. Group excess series before assigning the eight chart colours.",
    "With more series than the eight colours, give each its own mark and colour and list only the ones worth naming; the chart still draws every mark.",
    "On a touch screen the first tap on a filtering entry brings its series forward and the second filters to it.",
    "Colours you pass yourself are yours to check for contrast on both themes. Under forced colours the mark is drawn in the text colour.",
  ],
  related: ["chart-card", "line-chart", "bar-chart"],
}
