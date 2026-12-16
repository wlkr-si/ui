import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Rating",
  category: "inputs",
  description: "Collect a score in stars, or show one. Whole or half steps, with a read-only mode for averages.",
  summary: "A star rating input with radio semantics, half steps, hover preview and a fractional read-only display.",
  keywords: ["rating", "stars", "review", "score", "feedback", "radio"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Rating } from "@/components/wlkr/rating"

<Rating label="Rate this release" defaultValue={4} onValueChange={(value) => console.log(value)} />`,
  examples: [
    { id: "basic", title: "Basic", description: "Use whole stars when a quick answer matters more than precision." },
    { id: "half-steps", title: "Half steps", description: "Allow half stars and show the value when the score is compared or averaged later." },
    { id: "read-only", title: "Read only", description: "Show an average or a saved score that the reader cannot change." },
    { id: "sizes", title: "Sizes", description: "Match the height of the controls beside the rating." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the rating for assistive technology." },
    { name: "value", type: "number", description: "The controlled score." },
    { name: "defaultValue", type: "number", default: "0", description: "The starting score when uncontrolled." },
    { name: "onValueChange", type: "(value: number) => void", description: "Called with the new score." },
    { name: "max", type: "number", default: "5", description: "How many stars to show." },
    { name: "step", type: "1 | 0.5", default: "1", description: "Whole stars or half stars." },
    { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "Matches the corresponding control height." },
    { name: "readOnly", type: "boolean", description: "Shows the score as an image with fractional fill and no interaction." },
    { name: "disabled", type: "boolean", description: "Dims the rating and blocks changes." },
    { name: "clearable", type: "boolean", description: "Lets a press on the selected score clear it back to zero." },
    { name: "showValue", type: "boolean", description: "Adds a mono readout of the score beside the stars." },
    { name: "name", type: "string", description: "Submits the score with a form through a hidden input." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the rating sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: 'React.ComponentProps<"div">', description: "Native div props pass through, except `style`, `defaultValue` and `onChange`. `className` is added after the rating's own classes, which win any conflict." },
  ] }],
  notes: [
    "A radio group: Tab reaches the selected score, arrow keys move and select, Home and End jump to the lowest and highest.",
    "Arrow keys follow the reading direction, so the layout and the keys stay matched in right-to-left text.",
    "Hovering previews a score with a mouse only, so touch never leaves a preview behind.",
    "The pop on select and the fill transition are off under reduced motion.",
  ],
  related: ["radio-group", "segmented", "progress", "stat"],
}
