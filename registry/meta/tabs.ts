import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Tabs",
  category: "navigation",
  description: "Switch between panels on a page or keep a row of closable workspace views open.",
  summary: "Keyboard-operated tabs with panels, four control sizes and a horizontally scrollable strip for closable views.",
  keywords: ["tabs", "panels", "open views", "workspace", "navigation"],
  since: "0.29.0",
  usage: `import { Tabs } from "@/components/wlkr/tabs"

<Tabs
  aria-label="Project"
  items={[
    { value: "overview", label: "Overview", panel: <Overview /> },
    { value: "activity", label: "Activity", panel: <Activity /> },
  ]}
/>`,
  examples: [
    { id: "default", title: "Page tabs", description: "Give each section of the page its own panel." },
    { id: "views", title: "Open views", description: "Use a closable tab for each open workspace view, leaving any pinned view without a close button." },
    { id: "sizes", title: "Sizes", description: "Match the tab height to the nearby controls with one of the four shared sizes." },
    { id: "disabled", title: "Disabled", description: "Disable a tab when its panel is temporarily unavailable." },
  ],
  api: [{ props: [
    { name: "items", type: "readonly TabItem[]", description: "Each item has a unique value, a text label, a panel, and optional icon, disabled and closable properties." },
    { name: "aria-label / aria-labelledby", type: "string", description: "Names the group of tabs." },
    { name: "variant", type: '"default" | "views"', default: '"default"', description: "Choose page tabs or an open-views strip." },
    { name: "size", type: '"xs" | "sm" | "default" | "lg"', default: '"default"', description: "24, 28, 32 or 36px in the shared control scale." },
    { name: "value", type: "string", description: "Controls the selected tab." },
    { name: "defaultValue", type: "string", description: "Sets the initial selection for uncontrolled tabs. The first enabled tab is used by default." },
    { name: "onValueChange", type: "(value: string) => void", description: "Receives the next selected value." },
    { name: "onClose", type: "(value: string) => void", description: "Remove the requested item from the list. Only closable items in the views variant expose a close action." },
    { name: "end", type: "ReactNode", description: "Controls pinned after the strip, such as a New tab button. They stay put while the tabs scroll." },
    { name: "flush", type: "boolean", default: "false", description: "Set when the tabs head a flush AppShell. The strip sticks to the top at header height on the page surface, and the panels run edge to edge." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the tabs sit: margins, width, flex and grid placement. Nothing that changes their look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Other div props pass through to the root, except `style`, `children`, `defaultValue` and `onChange`. `className` is added after the component's own classes, which win any conflict." },
  ] }, { title: "TabsEndLabel", props: [
    { name: "children", type: "ReactNode", description: "The words of an end control. In a strip narrower than 520px they are hidden from view and the icon stands alone." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the label sits." },
  ] }],
  notes: [
    "Left and Right arrows cycle through enabled tabs, while Home and End move to the first and last enabled tabs. Moving focus also selects the tab.",
    "Delete closes the focused view when it is closable. Closing the selected view moves to the next enabled view, then the previous one if needed.",
    "A long label is cut with an ellipsis; the full label stays its accessible name and tooltip.",
    "An edge of the strip fades while tabs are hidden past it.",
    "The selected tab scrolls into view when it overflows. Panels stay mounted so switching tabs preserves their state.",
  ],
  related: ["segmented", "liquid-tabs"],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
