import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Badge",
  category: "data",
  description: "Show a short status, a count beside a label or a dot for an unread item.",
  summary: "A compact status label, count or dot in five semantic tones.",
  keywords: ["badge", "count", "status", "unread", "dot"],
  since: "0.29.0",
  usage: `import { Badge } from "@/components/wlkr/badge"

<Badge tone="success">Synced</Badge>`,
  examples: [
    { id: "count", title: "Count", description: "Put a count beside the label it belongs to, such as a sidebar inbox." },
    { id: "status", title: "Status", description: "Use a short status label and pick the tone that matches its meaning." },
    { id: "dot", title: "Dot", description: "Use a bare dot alongside a labeled item and give the dot a name when it adds meaning." },
  ],
  api: [{ props: [
    { name: "variant", type: '"status" | "count" | "dot"', default: '"status"', description: "Choose a label, a numeric count or a bare dot." },
    { name: "tone", type: '"neutral" | "brand" | "success" | "warning" | "danger"', default: '"neutral"', description: "Selects the semantic colour." },
    { name: "children", type: "React.ReactNode", description: "Text for a status or a number for a count. Dots have no children." },
    { name: "aria-label", type: "string", description: "Names a dot that has a meaning of its own, such as Unread." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the badge sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"span\">", description: "Native span props and ref pass through, except `style` and `role`. `className` is added after the badge's own classes, which win any conflict." },
  ] }],
  notes: ["Unlabeled dots are hidden from assistive technology. A status with visible text communicates its meaning without colour."],
  related: ["chip"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
