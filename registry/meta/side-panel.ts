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
    { id: "default", title: "Default", description: "Cards stacked in a 288px column." },
    { id: "wide", title: "Wide", description: "`placement=\"under\"` takes the width it is given and grows with its cards, which sit in a row when there is room, as they do under the content on a tablet.", stage: "fill" },
  ],
  api: [
    { props: [
      { name: "children", type: "ReactNode", description: "Usually Card components. Each card straight inside the panel takes a 16px inset, tinted or not." },
      { name: "placement", type: "\"side\" | \"under\"", default: "\"side\"", description: "`side` is a 288px column that fills the height and scrolls on its own. `under` takes the width it is given and grows with its cards. Inside AppShell the panel moves under the content by itself when the frame narrows." },
      { name: "aria-label", type: "string", default: "\"Side panel\"", description: "Names the complementary landmark." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the panel sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"aside\">", description: "Native props and ref pass through, except `style`. `className` is added after the panel's own classes, which win any conflict." },
    ] },
  ],
  notes: [
    "It renders an `<aside>`, the complementary landmark.",
    "It scrolls on its own when its cards are taller than the frame.",
    "Inside AppShell it follows the frame, not the screen: narrower than 1100px it sits under the content. Its gutters match the content's: 16px in a narrow frame, 24px between and around cards from 768px and 24px at the sides from 1024px.",
  ],
  related: ["app-shell", "card"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
