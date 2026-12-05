import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Tilt card",
  category: "effects",
  description: "A card that leans toward the pointer and catches a little light.",
  summary: "A raised card that tilts in 3D under the mouse with an optional glare, and stays flat for touch and reduced motion.",
  keywords: ["tilt", "3d", "card", "hover", "parallax", "glare", "perspective"],
  since: "0.30.0",
  system: true,
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  usage: `import { TiltCard } from "@/components/wlkr/tilt-card"

<TiltCard>
  <h3>Studio plan</h3>
  <p>Unlimited projects and five seats.</p>
</TiltCard>`,
  examples: [
    { id: "default", title: "Default", description: "Use it for one or two feature cards on a marketing page, never for a whole grid of data." },
    { id: "strong", title: "Stronger lean", description: "Raise max for a small card that should feel like an object." },
    { id: "no-glare", title: "Without glare", description: "Turn the glare off over photographs or busy content." },
  ],
  api: [{ props: [
    { name: "max", type: "number", default: "8", description: "Largest lean in degrees." },
    { name: "glare", type: "boolean", default: "true", description: "Adds a soft highlight that follows the pointer." },
    { name: "Native props and ref", type: 'React.ComponentProps<"div">', description: "Pass through. className is merged on the root." },
  ] }],
  notes: ["The lean is written straight to CSS variables, so moving the pointer never re-renders React.", "It only responds to a mouse. Touch, pen and reduced motion get a plain card."],
  related: ["card", "magnetic", "spotlight-card"],
}
