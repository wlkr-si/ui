import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Empty State",
  category: "feedback",
  description: "Fill an empty list or page with what belongs there and the way to add it.",
  summary: "A centred empty state with an icon tile, title, description, action slot, two sizes and a dashed bordered variant.",
  keywords: ["empty state", "empty", "placeholder", "no results", "zero state", "blank slate"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { Inbox } from "lucide-react"
import { Button } from "@/components/wlkr/button"
import { EmptyState } from "@/components/wlkr/empty-state"

<EmptyState
  icon={<Inbox />}
  title="No issues assigned"
  description="Issues assigned to you show up here."
  actions={<Button>New issue</Button>}
/>`,
  examples: [
    { id: "basic", title: "Basic", description: "Use it when a list or page has nothing to show yet." },
    { id: "bordered", title: "Bordered", description: "Add the dashed outline when the empty area needs its own edge, such as a drop zone or a blank panel." },
    { id: "sizes", title: "Sizes", description: "Use the small size inside cards, side panels and table bodies." },
    { id: "no-results", title: "No results", description: "Use it when a search or filter matches nothing, with a way back." },
  ],
  api: [{ props: [
    { name: "title", type: "ReactNode", description: "Says what is empty." },
    { name: "description", type: "ReactNode", description: "One or two sentences on what belongs here." },
    { name: "icon", type: "ReactNode", description: "An icon shown in the tile. Leave it out to drop the tile and its grid." },
    { name: "actions", type: "ReactNode", description: "Buttons beneath the text, centred and wrapping." },
    { name: "size", type: '"sm" | "default"', default: '"default"', description: "Scales the tile, type and padding." },
    { name: "bordered", type: "boolean", description: "Draws a dashed outline with rounded corners." },
    { name: "titleAs", type: '"h2" | "h3" | "h4" | "h5" | "h6" | "p"', default: '"h3"', description: "The element for the title, so it fits the page's heading order." },
    { name: "children", type: "ReactNode", description: "Extra content beneath the actions, such as a link to the docs." },
    { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the empty state sits: margins, width, flex and grid placement. Nothing that changes its look." },
    { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style`. `className` is added after the empty state's own classes, which win any conflict." },
  ] }],
  notes: [
    "The icon tile and the dotted grid behind it are decoration and hidden from assistive technology; the title carries the meaning.",
    "The grid is drawn with CSS gradients and a mask, with no images or scripts.",
    "Nothing animates, so there is no reduced motion variant.",
  ],
  related: ["skeleton", "card", "button", "table"],
}
