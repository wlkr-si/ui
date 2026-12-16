import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Nav rail",
  category: "navigation",
  order: 42,
  description: "A narrow column of icons for the top-level sections, named by tooltips.",
  summary: "A vertical icon navigation rail with tooltips, a current section and a bottom slot, which becomes a labelled list inside the app shell drawer.",
  keywords: ["rail", "icon navigation", "sections", "vertical", "sidebar"],
  since: "0.29.0",
  stage: "center",
  usage: `import { House, Users } from "lucide-react"
import { NavRail } from "@/components/wlkr/nav-rail"

<NavRail current="home" items={[
  { id: "home", label: "Home", icon: <House />, href: "/" },
  { id: "people", label: "People", icon: <Users />, href: "/people" },
]} />`,
  examples: [
    { id: "default", title: "Default", description: "One icon per section, with the current one filled." },
    { id: "end", title: "End slot", description: "`end` pins help and settings to the bottom." },
  ],
  api: [
    { title: "NavRail", props: [
      { name: "items", type: "NavRailItem[]", description: "`{ id, label, icon, href? }` for each section." },
      { name: "current", type: "string", description: "The id of the section being shown." },
      { name: "onSelect", type: "(id, event) => void", description: "Runs when an item is pressed. Call `event.preventDefault()` to route yourself." },
      { name: "end", type: "ReactNode", description: "Pinned to the bottom." },
      { name: "label", type: "string", default: "\"Sections\"", description: "Names the navigation landmark." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the rail sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"nav\">", description: "Native nav props and ref pass through, except `style`. `className` is added after the rail's own classes, which win any conflict." },
    ] },
    { title: "NavRailLink", props: [
      { name: "label", type: "string", description: "Tooltip and accessible name." },
      { name: "icon", type: "ReactNode", description: "The icon." },
      { name: "current", type: "boolean", default: "false", description: "Marks it as the current page." },
      { name: "href", type: "string", description: "Renders a link instead of a button." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the link sits: margins, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"a\">", description: "Native props pass through, except `style`. `className` is added after the link's own classes, which win any conflict." },
    ] },
  ],
  notes: [
    "Every item has a text name for screen readers; the tooltip shows the same words.",
    "Tab moves through the items. Tooltips appear on keyboard focus as well as hover.",
    "Inside AppShell's navigation drawer it becomes a list with the names beside the icons, and drops the tooltips.",
    "A NavRailLink that opens a Popover or Menu stays filled while it is open.",
  ],
  related: ["app-shell", "sidebar", "tooltip"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/app-shell.json", "https://ui.wlkr.si/r/tooltip.json"],
  system: true,
}
