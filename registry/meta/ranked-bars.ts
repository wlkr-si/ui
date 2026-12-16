import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Ranked Bars",
  category: "data",
  description: "Rank named values on a shared scale with horizontal meters.",
  summary: "An ordered list, sorted by value, with a native meter and a tabular readout for every row.",
  keywords: ["chart", "bars", "ranking", "meter", "comparison"],
  since: "0.29.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { RankedBars } from "@/components/wlkr/ranked-bars"

<RankedBars label="Top features" max={100} unit="%" items={[
  { label: "Analytics", value: 84 },
  { label: "Automations", value: 63 },
  { label: "Integrations", value: 50 },
]} />`,
  examples: [
    { id: "percentage", title: "Shared maximum", description: "Use a fixed ceiling when values are percentages or scores." },
    { id: "counts", title: "Relative counts", description: "Omit the ceiling to compare every item with the largest count." },
    { id: "empty", title: "Empty", description: "Use the empty state when there are no items to rank." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Accessible name for the ranking." },
    { name: "items", type: "readonly RankedBar[]", description: "Labels and finite values, sorted from highest to lowest. Supply an id when items can change." },
    { name: "max", type: "number", description: "Positive ceiling for every meter. Defaults to the largest positive value." },
    { name: "unit", type: "string", description: "Suffix for the visible and accessible readings." },
    { name: "formatValue", type: "(value: number) => string", description: "Custom formatting for the original value, including readings outside the meter's scale." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the ranking sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: 'React.ComponentProps<"ol">', description: "Native ol props pass through, except `style`. `className` is added after the ranking's own classes, which win any conflict. The empty state takes `className` and `xstyle` too." },
  ] }],
  notes: ["Every row exposes its name, scale and reading through a native HTML meter."],
  related: ["chart-card", "line-chart", "progress"],
}
