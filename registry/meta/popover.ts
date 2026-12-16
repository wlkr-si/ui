import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Popover",
  category: "basics",
  order: 21,
  description: "A small floating panel anchored to the control that opened it.",
  summary: "An accessible popover with a title or label, four sides, three alignments, edge-to-edge rows and controlled or uncontrolled state.",
  keywords: ["popover", "overlay", "floating", "panel", "dropdown"],
  since: "0.29.0",
  usage: `import { Button } from "@/components/wlkr/button"
import { Popover } from "@/components/wlkr/popover"

<Popover trigger={<Button variant="secondary">Details</Button>} title="Storage">
  4.2 of 10 GB used
</Popover>`,
  examples: [
    { id: "default", title: "Default", description: "A visible title names the panel. Use it for details that don't need to stop the page." },
    { id: "form", title: "Form", description: "A few fields with their own action. `PopoverClose` closes the panel from inside." },
    { id: "rows", title: "Rows", description: "`flush` lets rows run to the inner edge, for an account or view switcher. Name an untitled popover with `aria-label`." },
    { id: "sides", title: "Sides", description: "Open above, below or beside the trigger. It flips when there is no room." },
    { id: "align", title: "Alignment", description: "Line the panel up with the start, centre or end of the trigger." },
    { id: "controlled", title: "Controlled", description: "Drive `open` yourself when something other than the trigger needs to close it." },
  ],
  api: [
    { title: "Popover", props: [
      { name: "trigger", type: "ReactElement", description: "Required. The single element that opens the popover." },
      { name: "title", type: "ReactNode", description: "Heading that names the panel. Without it, `aria-label` is required." },
      { name: "children", type: "ReactNode", description: "The panel content." },
      { name: "flush", type: "boolean", default: "false", description: "Removes the content padding, for rows that bring their own." },
      { name: "side", type: "\"top\" | \"right\" | \"bottom\" | \"left\"", default: "\"bottom\"", description: "Preferred side of the trigger." },
      { name: "align", type: "\"start\" | \"center\" | \"end\"", default: "\"center\"", description: "Alignment along that side." },
      { name: "open", type: "boolean", description: "Controlled state." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Open on first render." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Runs when the popover opens or closes." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the panel sits: margins and width. Nothing that changes its look." },
      { name: "Native props and ref", type: "Radix Popover.Content props", description: "Pass through to the panel, except `style`. `className` is added after the panel's own classes, which win any conflict." },
    ] },
    { title: "PopoverClose", props: [
      { name: "asChild", type: "boolean", default: "false", description: "Gives the single child the job of closing the popover." },
    ] },
  ],
  notes: [
    "Opening moves focus into the panel. Escape and a press outside close it, and Escape returns focus to the trigger.",
    "The page stays usable behind it. Use Dialog when the task has to be finished or dismissed first.",
    "It scrolls when the screen is too short, stays inside the screen edges and appears at once under reduced motion.",
  ],
  related: ["menu", "tooltip", "dialog"],
  dependencies: ["radix-ui", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
