import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Toggle",
  category: "actions",
  description: "A button that stays pressed. For one setting that is on or off, like bold or pinned.",
  summary: "A two-state button with ghost and outline variants on the four control sizes.",
  keywords: ["toggle", "pressed", "button", "toolbar", "bold", "pin"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Toggle } from "@/components/wlkr/toggle"

<Toggle aria-label="Bold"><Bold /></Toggle>

<Toggle variant="outline" pressed={pinned} onPressedChange={setPinned}><Pin /> Pinned</Toggle>`,
  examples: [
    { id: "default", title: "Toolbar", description: "Use icon toggles side by side for formatting marks that can combine." },
    { id: "outline", title: "Outline with a label", description: "Use the outline variant when the toggle stands alone and needs an edge." },
    { id: "sizes", title: "Sizes", description: "Match the controls beside it." },
    { id: "disabled", title: "Disabled", description: "A disabled toggle keeps showing its state." },
  ],
  api: [{ props: [
    { name: "pressed", type: "boolean", description: "Controlled state." },
    { name: "defaultPressed", type: "boolean", default: "false", description: "Starting state when uncontrolled." },
    { name: "onPressedChange", type: "(pressed: boolean) => void", description: "Called with the next state." },
    { name: "variant", type: '"ghost" | "outline"', default: '"ghost"', description: "Ghost for toolbars, outline when it stands alone." },
    { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "Matches the corresponding control height." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the toggle sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "Native props and ref", type: 'React.ComponentProps<"button">', description: "Pass through, except `style`. `className` is added after the toggle's own classes, which win any conflict. An icon-only toggle needs an aria-label." },
  ] }],
  notes: ["It is a button with aria-pressed, so Space and Enter work and screen readers say the state.", "For a choice between options use Segmented; for a setting that applies at once use Switch."],
  related: ["segmented", "switch", "icon-button", "button"],
}
