import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Line Chart",
  category: "data",
  description: "Plot observations over time and read the values at any date with a pointer or keyboard.",
  summary: "A responsive SVG time series with one value axis, a point readout and a data table.",
  keywords: ["chart", "line", "time series", "svg", "data", "trend"],
  since: "0.29.0",
  system: true,
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/chart-legend.json"],
  usage: `import { LineChart } from "@/components/wlkr/line-chart"

<LineChart label="Active users" series={[{
  id: "users",
  label: "Active users",
  points: [
    { time: Date.UTC(2026, 0, 1), value: 420 },
    { time: Date.UTC(2026, 1, 1), value: 560 },
    { time: Date.UTC(2026, 2, 1), value: 790 },
  ],
}]} />`,
  examples: [
    { id: "single", title: "Single series", description: "Name a single series in the chart title." },
    { id: "comparison", title: "Multiple series", description: "Pair the plot with a legend and expand Chart data to compare exact values." },
    { id: "eight-series", title: "Eight series", description: "The seventh and eighth series have labels beside their final values." },
    { id: "gaps", title: "Missing observations", description: "Pass null to draw a gap where an observation is missing." },
    { id: "empty", title: "Empty", description: "Show the empty state before there are any observations." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Accessible name of the plot and data table." },
    { name: "series", type: "readonly LineChartSeries[]", description: "Series with an id, label, optional colour and points. Times are Unix milliseconds. A null value breaks the line." },
    { name: "unit", type: "string", description: "Suffix for the axis labels, readout and data values." },
  ] }],
  notes: ["Dates use UTC. Left and Right move through observations, Home and End jump to the ends, and Escape clears the readout."],
  related: ["chart-card", "chart-legend", "ranked-bars", "sparkline"],
}
