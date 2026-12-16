import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Chart Card",
  category: "data",
  description: "Group a chart, its controls and legend on one raised surface.",
  summary: "A chart surface with a title row, optional controls, a coordinated legend and a footnote.",
  keywords: ["chart", "card", "plot", "legend", "footnote"],
  since: "0.29.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/card.json", "https://ui.wlkr.si/r/chart-legend.json"],
  usage: `import { ChartCard } from "@/components/wlkr/chart-card"
import { ChartLegend } from "@/components/wlkr/chart-legend"
import { LineChart } from "@/components/wlkr/line-chart"

<ChartCard title="Weekly signups" legend={<ChartLegend series={series} />}>
  <LineChart label="Weekly signups" series={series} />
</ChartCard>`,
  examples: [
    { id: "with-legend", title: "With legend and footnote", description: "Name the series in the legend and give the measurement window in the footnote." },
    { id: "with-action", title: "With an action", description: "Place a chart action beside the title." },
  ],
  api: [{ props: [
    { name: "title", type: "React.ReactNode", description: "Heading in the card's first row." },
    { name: "titleAs", type: '"h2" | "h3" | "h4"', default: '"h3"', description: "Heading level, so the card fits the page's outline." },
    { name: "actions", type: "React.ReactNode", description: "Controls aligned to the end of the title row." },
    { name: "legend", type: "React.ReactNode", description: "Series key placed between the title and plot." },
    { name: "children", type: "React.ReactNode", description: "The plot or ranked list." },
    { name: "footnote", type: "React.ReactNode", description: "Optional caption for the measurement or source." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the card sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props pass through to the card, except `style`. `className` is added after the card's own classes." },
  ] }],
  notes: ["A legend and its plot share focus and hover emphasis when they are inside the same card."],
  related: ["card", "chart-legend", "line-chart", "ranked-bars"],
}
