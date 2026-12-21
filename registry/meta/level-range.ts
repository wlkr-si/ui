import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Level range",
  category: "inputs",
  description: "Picks a range of named steps, such as medium to high.",
  summary: "A compact range control for ordered, named steps: a bar per step, the chosen names above, and two native range inputs underneath.",
  keywords: ["range", "slider", "levels", "steps", "min", "max", "effort", "tier", "size", "dual", "two thumbs"],
  since: "0.37.0",
  usage: `import { LevelRange } from "@/components/wlkr/level-range"

const [effort, setEffort] = React.useState({ min: "medium", max: "high" })

<LevelRange
  label="Effort"
  levels={["low", "medium", "high", "max"]}
  value={effort}
  onValueChange={setEffort}
/>`,
  examples: [
    { id: "default", title: "Default", description: "Use it when both ends of a range have names and there are three to seven steps. For numbers, use a Slider." },
    { id: "list", title: "In a list", description: "Its best place is a dense settings list. Bars keep one width per step, so ranges compare down the column." },
    { id: "single", title: "One step", description: "Both ends can sit on the same step. Drag away from it to open the range again." },
    { id: "disabled", title: "Disabled", description: "Disable it when the range is set somewhere else." },
  ],
  api: [{
    props: [
      { name: "label", type: "string", description: "Accessible name of the pair, such as \"Effort\"." },
      { name: "levels", type: "readonly string[]", description: "Step names in order, lowest first. Keep them short and unique." },
      { name: "value", type: "{ min: string; max: string }", description: "Controlled range, as two names from `levels`. A name that is not in the list counts as the first or last step." },
      { name: "defaultValue", type: "{ min: string; max: string }", description: "Starting range when uncontrolled. Defaults to every step." },
      { name: "onValueChange", type: "(value: { min: string; max: string }) => void", description: "Called each time an end moves to another step." },
      { name: "minLabel", type: "string", default: "\"Lowest\"", description: "Accessible name of the lower end." },
      { name: "maxLabel", type: "string", default: "\"Highest\"", description: "Accessible name of the upper end." },
      { name: "disabled", type: "boolean", default: "false", description: "Dims the control and stops it from changing." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the control sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "Native props and ref", type: "React.ComponentProps<\"div\">", description: "Pass through to the wrapper, except `style`. `className` is added after the control's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "Press or drag a step and the nearest end moves to it. The ends meet but never cross.",
    "Resting the pointer on a step shows the range a press would give. On touch, a small label names the step under the finger.",
    "Each end is a native range input: Tab moves between them, arrow keys step, Home and End jump, and screen readers hear the step's name.",
    "A vertical swipe that starts on the bars scrolls the page and changes nothing.",
    "The names reserve the width of the longest step, so nothing beside the control moves as they change. Short names also line up from one control to the next.",
    "It does not submit with forms. Mirror the value into hidden inputs if you need that.",
    "Bars change at once from the keyboard and under reduced motion.",
  ],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  related: ["slider", "segmented", "pixel-slider"],
  system: true,
}
