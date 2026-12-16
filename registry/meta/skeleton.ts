import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Skeleton",
  category: "feedback",
  description: "Reserve space for text, an avatar or a panel while content loads.",
  summary: "A loading placeholder in block, text and circle shapes with a reduced-motion-aware pulse.",
  keywords: ["skeleton", "loading", "placeholder", "busy", "pulse"],
  since: "0.29.0",
  usage: `import { Skeleton } from "@/components/wlkr/skeleton"

<section aria-label="Project summary" aria-busy="true">
  <Skeleton variant="text" />
</section>`,
  examples: [
    { id: "block", title: "Block", description: "Reserve the space that a preview or panel will fill." },
    { id: "text", title: "Text", description: "Vary the widths of text placeholders to match the content being loaded." },
    { id: "circle", title: "Circle", description: "Reserve a circular space for a profile image beside its text." },
    { id: "static", title: "Static", description: "Turn off the pulse when the loading view should stay still." },
  ],
  api: [{ props: [
    { name: "variant", type: '"block" | "text" | "circle"', default: '"block"', description: "Shape of the placeholder." },
    { name: "animate", type: "boolean", default: "true", description: "Plays a gentle pulse when the user allows motion." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the placeholder sits and how wide it is, to match the content that will replace it: margins, width, flex and grid placement." },
    { name: "...props", type: "React.ComponentProps<\"span\">", description: "Native span props and ref pass through, except `style`. `className` is added after the placeholder's own classes; use it for a height the variants don't cover." },
  ] }],
  notes: [
    "Skeletons are hidden from assistive technology. Set aria-busy on the content region while it loads.",
    "The pulse turns off when reduced motion is requested.",
  ],
  related: ["pixel-skeleton"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
