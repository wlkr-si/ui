import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Stat",
  category: "basics",
  order: 10,
  description: "Show a metric with a label, and its trend, note or small chart.",
  summary: "A metric tile with a monospaced value and an optional trend, note and chart slot, alongside a responsive Stats grid.",
  keywords: ["stat", "stats", "metric", "tile", "number", "dashboard"],
  since: "0.25.0",
  system: true,
  dependencies: ["lucide-react"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  usage: `import { Stat, Stats } from "@/components/wlkr/stat"

<Stats>
  <Stat label="Recordings" value="128" trend={{ direction: "up", value: "12%" }} note="This year" />
  <Stat label="Listening" value="42h" note="This year" />
  <Stat label="Composers" value="24" />
  <Stat label="Saved" value="96" />
</Stats>`,
  examples: [
    { id: "default", title: "Single metric", description: "Show a single tile when the label already explains the value." },
    { id: "with-note", title: "With a note", description: "Add a note when the value needs context such as a time range." },
    { id: "grid", title: "Stats grid", description: "Group related metrics in a grid that switches from two to four columns on wider screens." },
    { id: "trend", title: "Trend", description: "Add `trend` to say which way the value moved: up, down or flat. Up reads as success and down as danger." },
    { id: "trend-tone", title: "When down is good", description: "Set the trend's `tone` when the direction and the news disagree, as with a falling bounce rate." },
    { id: "chart", title: "Small chart", description: "Put a Sparkline in `chart`. It stretches across the foot of the tile." },
    { id: "trend-and-chart", title: "Trend and chart", description: "The dashboard tile: a value, its trend and the line behind it." }
  ],
  api: [
    {
      title: "Stat",
      props: [
        { name: "tint", type: "boolean", description: "Sets the stat on a flat tint of the page. Off by default: space and the title hold it together." },
        {
          name: "label",
          type: "ReactNode",
          description: "Required metric name."
        },
        {
          name: "value",
          type: "ReactNode",
          description: "Required metric value, shown in text-2xl with tabular figures."
        },
        {
          name: "note",
          type: "ReactNode",
          description: "Optional supporting text below the value, shown in text-xs."
        },
        {
          name: "trend",
          type: "StatTrend",
          description: "Optional change under the value: `direction` (up, down or flat), `value` and an optional `tone` (success, danger or neutral). Tone defaults to success for up, danger for down and neutral for flat."
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "Optional decorative icon at the end of the label row, saying what is counted."
        },
        {
          name: "chart",
          type: "ReactNode",
          description: "Optional small chart, such as a Sparkline, stretched across the foot of the tile."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through. className is merged on the root."
        }
      ]
    },
    {
      title: "Stats",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Stat tiles to place in the responsive grid."
        },
        {
          name: "Native props and ref",
          type: "React.ComponentProps<\"div\">",
          description: "Native div props and ref pass through. className is merged on the root."
        }
      ]
    }
  ],
  notes: [
    "Values use font-mono and wrap in narrow tiles.",
    "Stats uses two equal columns by default and four at 56.25em and wider.",
    "A trend is read as its direction and value, such as Up 12%, so the colour and arrow never carry it alone.",
    "Set aria-live when a changing value needs to be announced."
  ],
  related: [
    "card",
    "sparkline"
  ]
}
