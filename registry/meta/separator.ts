import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Separator",
  category: "basics",
  description: "Divide groups in a layout with a horizontal or vertical hairline.",
  summary: "A horizontal or vertical divider with an optional accessible separator role.",
  keywords: ["separator", "divider", "horizontal", "vertical", "rule"],
  since: "0.29.0",
  usage: `import { Separator } from "@/components/wlkr/separator"

<Separator orientation="vertical" />`,
  examples: [
    { id: "horizontal", title: "Horizontal", description: "Separate sections stacked on a page." },
    { id: "vertical", title: "Vertical", description: "Separate neighbouring groups of controls in a toolbar." },
    { id: "semantic", title: "Semantic", description: "Expose a meaningful break between pieces of content to assistive technology." },
  ],
  api: [{ props: [
    { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Direction of the divider." },
    { name: "decorative", type: "boolean", default: "true", description: "Set to false when the separator communicates a meaningful section break." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the separator sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style` and `role`. `className` is added after the separator's own classes, which win any conflict." },
  ] }],
  notes: ["Vertical separators stretch to the height of their flex row."],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
