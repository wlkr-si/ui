import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Side panel",
  category: "navigation",
  order: 44,
  description: "A column of cards beside the content that spreads out when it is given the width.",
  summary: "A complementary right-hand column of stacked cards which lays them side by side when the app shell moves it under the content.",
  keywords: ["side panel", "aside", "right column", "cards", "complementary"],
  since: "0.29.0",
  stage: "center",
  usage: `import { SidePanel } from "@/components/wlkr/side-panel"

<SidePanel>
  <Card>…</Card>
  <Card>…</Card>
</SidePanel>`,
  examples: [
    { id: "default", title: "Default", description: "Cards stacked in a 256px column." },
    { id: "wide", title: "Wide", description: "With more room the same cards sit in a row, as they do under the content on a tablet.", stage: "fill" },
  ],
  api: [
    { props: [
      { name: "children", type: "ReactNode", description: "Usually Card components." },
      { name: "aria-label", type: "string", default: "\"Side panel\"", description: "Names the complementary landmark." },
      { name: "...props", type: "React.ComponentProps<\"aside\">", description: "Native props pass through; `className` is merged." },
    ] },
  ],
  notes: [
    "It renders an `<aside>`, the complementary landmark.",
    "It scrolls on its own when its cards are taller than the frame.",
  ],
  related: ["app-shell", "card"],
  dependencies: [],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  system: true,
}
