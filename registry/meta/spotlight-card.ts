import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Spotlight Card",
  category: "effects",
  description: "A raised card whose border and a soft wash follow the pointer.",
  summary: "A surface card with a pointer-tracked border glow and radial wash, plus title and description helpers.",
  keywords: ["spotlight", "card", "hover", "glow", "pointer", "feature"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/components/wlkr/spotlight-card"

<SpotlightCard>
  <SpotlightCardTitle>Audit log</SpotlightCardTitle>
  <SpotlightCardDescription>Every change to the workspace, kept for 90 days.</SpotlightCardDescription>
</SpotlightCard>`,
  examples: [
    { id: "basic", title: "Basic", description: "Use one card to draw attention to a single feature or setting." },
    { id: "tones", title: "Tones", description: "Use the neutral tone where the brand colour would compete with nearby actions." },
    { id: "grid", title: "Grid", description: "Use a grid of cards for a feature overview; each card tracks the pointer on its own." },
  ],
  api: [
    { title: "SpotlightCard", props: [
      { name: "tone", type: '"brand" | "neutral"', default: '"brand"', description: "Colour of the border glow." },
      { name: "children", type: "React.ReactNode", description: "Card content." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the card sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: 'React.ComponentProps<"div">', description: "Native div props pass through to the card, except `style`. `className` is added after the card's own classes, which win any conflict." },
    ] },
    { title: "SpotlightCardTitle", props: [
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the title sits: margins, width, flex and grid placement." },
      { name: "...props", type: 'React.ComponentProps<"h3">', description: "Renders an h3 in the card title style. Native props pass through, except `style`." },
    ] },
    { title: "SpotlightCardDescription", props: [
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the description sits: margins, width, flex and grid placement." },
      { name: "...props", type: 'React.ComponentProps<"p">', description: "Renders a paragraph in the secondary text style. Native props pass through, except `style`." },
    ] },
  ],
  notes: [
    "The effect shows only for a hovering fine pointer; touch devices get the plain card.",
    "Reduced motion removes the glow and the wash entirely.",
    "The effect is decorative. Put links or buttons inside the card when it needs to be interactive.",
  ],
  related: ["card", "stat", "button"],
}
