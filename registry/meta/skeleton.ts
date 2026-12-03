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
    { name: "style", type: "React.CSSProperties", description: "Set a width or height to match the content that will replace the placeholder." },
  ] }],
  notes: [
    "Skeletons are hidden from assistive technology. Set aria-busy on the content region while it loads.",
    "The pulse turns off when reduced motion is requested.",
  ],
  related: ["pixel-skeleton"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  system: true,
}
