import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Tooltip",
  category: "basics",
  order: 22,
  description: "A short label for a control, shown on hover or keyboard focus.",
  summary: "An accessible tooltip for hover and keyboard focus with four sides, a shared delay for toolbars and icon rails, and popover-friendly triggers.",
  keywords: ["tooltip", "hint", "label", "hover", "icon"],
  since: "0.29.0",
  usage: `import { Home } from "lucide-react"
import { Button } from "@/components/wlkr/button"
import { Tooltip } from "@/components/wlkr/tooltip"

<Tooltip label="Home" side="right">
  <Button variant="ghost" size="icon" aria-label="Home"><Home aria-hidden="true" /></Button>
</Tooltip>`,
  examples: [
    { id: "default", title: "Default", description: "Names an icon button for sighted users. The button keeps its own `aria-label`." },
    { id: "sides", title: "Sides", description: "Above, below or beside the trigger. It flips when there is no room." },
    { id: "rail", title: "Icon rail", description: "Wrap neighbours in `TooltipProvider`: after the first label shows, the next ones follow at once." },
    { id: "sizes", title: "Control sizes", description: "The label stays the same size beside every control height." },
    { id: "text", title: "Explaining a label", description: "Add a few words to a button whose text is not enough on its own." },
    { id: "popover", title: "With a popover", description: "A tooltip can also be a popover trigger. It steps aside while the popover is open." },
  ],
  api: [
    { title: "Tooltip", props: [
      { name: "label", type: "ReactNode", description: "Required. A few words naming or explaining the trigger." },
      { name: "children", type: "ReactElement", description: "Required. A single focusable element that forwards its ref." },
      { name: "side", type: "\"top\" | \"right\" | \"bottom\" | \"left\"", default: "\"top\"", description: "Preferred side of the trigger." },
      { name: "align", type: "\"start\" | \"center\" | \"end\"", default: "\"center\"", description: "Alignment along that side." },
      { name: "delay", type: "number", default: "300", description: "Milliseconds the pointer rests before the label shows." },
      { name: "open", type: "boolean", description: "Controlled state." },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Open on first render." },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Runs when the label shows or hides." },
      { name: "Native props and ref", type: "Radix Tooltip.Trigger props", description: "Pass through to the trigger, so a Tooltip can be the `trigger` of a Popover, Dialog or Sheet." },
    ] },
    { title: "TooltipProvider", props: [
      { name: "delay", type: "number", default: "300", description: "Delay shared by the tooltips inside." },
      { name: "children", type: "ReactNode", description: "The toolbar or rail that holds them." },
    ] },
  ],
  notes: [
    "It shows on hover and on keyboard focus, and Escape hides it. The text describes the trigger to screen readers.",
    "Touch screens have no hover, so never put anything there that people need. Icon buttons still need an `aria-label`.",
    "A disabled button receives no pointer events, so its tooltip does not show.",
  ],
  related: ["popover", "button", "hint"],
  dependencies: ["radix-ui", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
