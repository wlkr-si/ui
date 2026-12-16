import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Alert",
  category: "feedback",
  description: "Call out something the reader should know, in place and in context.",
  summary: "An inline callout with five tones, a leading icon, an action slot and an optional dismiss button.",
  keywords: ["alert", "callout", "banner", "notice", "message", "warning", "error"],
  since: "0.30.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Alert } from "@/components/wlkr/alert"

<Alert tone="warning" title="Seats almost full">
  9 of 10 seats are in use.
</Alert>`,
  examples: [
    { id: "tones", title: "Tones", description: "Pick the tone that matches how much the message matters." },
    { id: "action", title: "Action", description: "Offer the next step when the message can be resolved right there." },
    { id: "dismissible", title: "Dismissible", description: "Pass onDismiss when the reader may clear a message they have seen." },
    { id: "title-only", title: "Title only", description: "Use a single line for short confirmations and errors." },
  ],
  api: [{ props: [
    { name: "tone", type: '"neutral" | "info" | "success" | "warning" | "danger"', default: '"neutral"', description: "Sets the icon and the colour of the leading rule." },
    { name: "surface", type: '"raised" | "overlay"', default: '"raised"', description: "The overlay surface, for an alert that floats over other content." },
    { name: "title", type: "ReactNode", description: "The short headline." },
    { name: "children", type: "ReactNode", description: "The description beneath the title." },
    { name: "icon", type: "ReactNode", description: "Replaces the tone's icon. Pass null to show none." },
    { name: "action", type: "ReactNode", description: "Buttons or links shown beneath the text." },
    { name: "onDismiss", type: "() => void", description: "Shows a dismiss button and runs when it is pressed. Remove the alert in response." },
    { name: "dismissLabel", type: "string", default: '"Dismiss"', description: "The accessible name of the dismiss button." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the alert sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style`. `className` is added after the alert's own classes, which win any conflict." },
  ] }],
  notes: [
    "Danger alerts use role alert and interrupt a screen reader; every other tone uses role status and waits its turn. Pass role to override.",
    "Tone is carried by both the icon and the rule, so it never depends on colour alone.",
    "The alert does not hide itself; onDismiss leaves removal to the parent.",
  ],
  related: ["status-dot", "badge", "progress"],
}
