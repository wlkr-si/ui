import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Progress",
  category: "feedback",
  description: "Show how much work is complete or indicate activity while the total is unknown.",
  summary: "A plain progress bar with a label, readable value and four control sizes.",
  keywords: ["progress", "completion", "loading", "determinate", "indeterminate"],
  since: "0.29.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Progress } from "@/components/wlkr/progress"

<Progress label="Setup tasks" value={2} max={5} />`,
  examples: [
    { id: "determinate", title: "Determinate", description: "Use a count when the completed work and total are known." },
    { id: "indeterminate", title: "Indeterminate", description: "Leave the value unset while progress is unknown." },
    { id: "sizes", title: "Sizes", description: "Match the height of the controls beside the progress bar." },
  ],
  api: [{ props: [
    { name: "label", type: "string", description: "Names the progress bar." },
    { name: "value", type: "number | null", description: "Completed amount. Omit it or pass null for indeterminate progress." },
    { name: "max", type: "number", default: "100", description: "The positive total. Values are kept within zero and this total." },
    { name: "valueText", type: "string", description: "Overrides the visible and accessible readout." },
    { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "Matches the corresponding control height." },
    { name: "hideLabel", type: "boolean", description: "Keeps the accessible name and lets the surrounding heading provide visual context." },
    { name: "announce", type: "boolean", description: "Politely announces changes to the visible readout." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the progress bar sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style`. `className` is added after the progress bar's own classes, which win any conflict." },
  ] }],
  notes: ["The indeterminate bar becomes a static striped track under reduced motion."],
  related: ["checklist", "pixel-progress"],
}
