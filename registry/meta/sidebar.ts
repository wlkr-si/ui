import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Sidebar",
  category: "navigation",
  order: 43,
  description: "The pages of one section, grouped, with the current one marked and counts at the end.",
  summary: "A titled sidebar navigation with labelled and collapsible groups, icons, a current page and count badges.",
  keywords: ["sidebar", "navigation", "menu", "pages", "groups", "collapsible"],
  since: "0.29.0",
  stage: "center",
  usage: `import { Sidebar } from "@/components/wlkr/sidebar"

<Sidebar title="Workspace" current="overview" groups={[
  { id: "pages", items: [
    { id: "overview", label: "Overview", href: "/" },
    { id: "inbox", label: "Inbox", href: "/inbox", count: 4 },
  ] },
]} />`,
  examples: [
    { id: "default", title: "Default", description: "A title and one group of pages." },
    { id: "groups", title: "Groups", description: "Label groups to separate them. `collapsible` lets one close." },
    { id: "counts", title: "Counts", description: "`count` shows a badge. Zero is hidden and long names are cut with an ellipsis." },
  ],
  api: [
    { title: "Sidebar", props: [
      { name: "title", type: "string", description: "Shown at the top; names the landmark." },
      { name: "groups", type: "SidebarGroup[]", description: "`{ id, label?, items, collapsible?, defaultOpen? }`." },
      { name: "current", type: "string", description: "The id of the page being shown." },
      { name: "onSelect", type: "(id, event) => void", description: "Runs when a page is pressed." },
      { name: "bare", type: "boolean", default: "false", description: "Drops the column's width, padding and surface and quietens the title, for a list of pages inside a card or page. The rows hang outside the column, so their icons line up with the text around them." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the sidebar sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"nav\">", description: "Native nav props and ref pass through, except `style`. `className` is added after the sidebar's own classes, which win any conflict." },
    ] },
    { title: "SidebarItem", props: [
      { name: "id", type: "string", description: "Matches `current`." },
      { name: "label", type: "string", description: "The page name." },
      { name: "icon", type: "ReactNode", description: "Shown before the name." },
      { name: "href", type: "string", description: "Renders a link instead of a button." },
      { name: "count", type: "number", description: "Shown as a badge." },
    ] },
  ],
  notes: [
    "A group with no items is left out, heading and all.",
    "The current page carries `aria-current=\"page\"`.",
    "A collapsible group heading is a button with `aria-expanded`. Enter and Space open and close it.",
    "Inside AppShell's navigation drawer the sheet supplies the surface, and the rows grow to 36px for fingers.",
  ],
  related: ["app-shell", "nav-rail", "badge"],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/app-shell.json", "https://ui.wlkr.si/r/badge.json"],
  system: true,
}
