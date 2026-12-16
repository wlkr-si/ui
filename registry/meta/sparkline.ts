import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Sparkline",
  category: "data",
  description: "A trend in a line of text, ending on its latest point.",
  summary: "A small inline SVG trend line with an optional soft area and pointer or keyboard scrubbing.",
  keywords: ["sparkline", "chart", "trend", "line", "inline", "metric", "svg", "scrub"],
  since: "0.24.0",
  usage: `import { Sparkline } from "@/components/wlkr/sparkline"

<Sparkline data={[4, 6, 5, 9, 8, 12, 11, 15]} label="Requests" />

<Sparkline data={latency} fill width={200} height={48} min={0} />

const [point, setPoint] = React.useState<{ index: number; value: number } | null>(null)
<Sparkline data={data} onScrub={setPoint} />`,
  examples: [
    { id: "default", title: "Default", description: "160 by 40 pixels, scaled to the data's own range." },
    { id: "fill", title: "Area", description: "`fill` adds a soft area when the line needs more weight, as in a tile." },
    { id: "sizes", title: "Sizes", description: "Set `width` and `height`. The line weight and end point stay the same at every size." },
    { id: "scale", title: "Fixed scale", description: "Set `min` and `max` so small changes look small, or so several lines share a scale." },
    { id: "scrub", title: "Scrub", description: "Point at the line, or focus it and use the arrow keys, and show the value from `onScrub`." },
  ],
  api: [{
    props: [
      { name: "data", type: "number[]", description: "The values, oldest first. Non-finite values are dropped." },
      { name: "width", type: "number", default: "160", description: "Preferred width in pixels. Shrinks to fit its container." },
      { name: "height", type: "number", default: "40", description: "Height in pixels." },
      { name: "fill", type: "boolean", default: "false", description: "Draws a soft area under the line." },
      { name: "min", type: "number", description: "Bottom of the scale. Defaults to the smallest value." },
      { name: "max", type: "number", description: "Top of the scale. Defaults to the largest value." },
      { name: "label", type: "string", description: "Name read before the min, max and latest summary." },
      { name: "onScrub", type: "(point: SparklinePoint | null) => void", description: "Reports the nearest point while scrubbing, and null when scrubbing ends." },
      { name: "animate", type: "boolean", default: "true", description: "Draws the line in on mount." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the sparkline sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"span\">", description: "Native span props and ref pass through to the root, except `style`. `className` is added after the sparkline's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "It is a single tab stop. Left and Right move between points, Home and End jump to the ends, and Escape clears.",
    "Screen readers hear the label with the min, max and latest value; scrubbed values are reported through onScrub only.",
    "Reduced motion shows the finished line straight away.",
    "The line uses the first chart colour. The ring around the latest point matches a raised surface.",
    "Empty data draws nothing and a single point draws a flat line, with no NaN in the path.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
  related: ["pixel-bars", "heat-grid", "rolling-number"],
}
