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
  ] }],
  notes: ["Vertical separators stretch to the height of their flex row."],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  system: true,
}
