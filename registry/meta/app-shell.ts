import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "App shell",
  category: "navigation",
  order: 40,
  description: "The frame an application sits in: header, rail, sidebar, content, side panel and status bar, folding down to a phone.",
  summary: "An application frame with header, icon rail, sidebar, scrolling main, side panel and status bar slots that fold into a drawer on smaller screens, with a skip link and landmarks.",
  keywords: ["app", "shell", "layout", "frame", "dashboard", "responsive", "drawer", "landmarks"],
  since: "0.29.0",
  stage: "fill",
  usage: `import { AppShell } from "@/components/wlkr/app-shell"

<AppShell
  header={<AppHeader home={{ label: "Northline", href: "/" }} />}
  rail={<NavRail items={sections} current="home" />}
  sidebar={<Sidebar title="Workspace" groups={pages} current="overview" />}
  panel={<SidePanel>{cards}</SidePanel>}
  statusBar={<StatusBar status="All systems normal" />}
>
  {content}
</AppShell>`,
  examples: [
    { id: "default", title: "Default", description: "Every slot filled. The frame folds by its own width, so in a narrow column the navigation is behind the menu button and the side panel sits under the content.", stage: "fill" },
    { id: "minimal", title: "Without navigation", description: "Any slot can be left out. Without a rail or sidebar there is no menu button.", stage: "fill" },
    { id: "phone", title: "Phone", description: "At 640px and below the rail joins the sidebar in one drawer, opened from the header.", stage: "fill" },
    { id: "collapsible", title: "Collapsible sidebar", description: "`collapsible` lets the header's button hide and show the sidebar on wide screens; once the frame is narrow it opens the drawer as before.", stage: "fill" },
    { id: "flush", title: "Flush", description: "`flush` removes the padding around the content, so a row of tabs can run edge to edge. Give the Tabs `flush` too.", stage: "fill" },
  ],
  api: [
    { title: "AppShell", props: [
      { name: "children", type: "ReactNode", description: "The main content. It scrolls; the other regions stay put." },
      { name: "header", type: "ReactNode", description: "The top bar, usually an AppHeader." },
      { name: "rail", type: "ReactNode", description: "Top-level sections, usually a NavRail." },
      { name: "sidebar", type: "ReactNode", description: "Pages of the current section, usually a Sidebar." },
      { name: "panel", type: "ReactNode", description: "The right-hand column, usually a SidePanel." },
      { name: "statusBar", type: "ReactNode", description: "The bottom strip, usually a StatusBar." },
      { name: "flush", type: "boolean", default: "false", description: "Removes the padding and gap around the content. A PageLayout inside brings the gutter back itself." },
      { name: "height", type: "number | string", default: "\"100dvh\"", description: "The frame's height, in pixels or any CSS length. It fills the window by default; give it a height to show a frame inside a page." },
      { name: "mainAs", type: "\"main\" | \"div\"", default: "\"main\"", description: "Use `div` when the page already has a main landmark." },
      { name: "mainId", type: "string", default: "\"main-content\"", description: "The id the skip link jumps to. A `div` main gets a generated one." },
      { name: "skipLabel", type: "string", default: "\"Skip to content\"", description: "Text of the skip link." },
      { name: "navigationTitle", type: "string", default: "\"Menu\"", description: "Names the drawer." },
      { name: "navigationOpen", type: "boolean", description: "Controls the drawer." },
      { name: "onNavigationOpenChange", type: "(open: boolean) => void", description: "Runs when the drawer opens or closes." },
      { name: "collapsible", type: "boolean", default: "false", description: "Lets the menu button hide and show the sidebar while it fits in the row." },
      { name: "sidebarOpen", type: "boolean", description: "Controls whether a collapsible sidebar shows." },
      { name: "defaultSidebarOpen", type: "boolean", default: "true", description: "Whether a collapsible sidebar starts shown." },
      { name: "onSidebarOpenChange", type: "(open: boolean) => void", description: "Runs when a collapsible sidebar is hidden or shown." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the frame sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native props and ref on the frame, except `style`. `className` is added after the frame's own classes, which win any conflict." },
    ] },
    { title: "AppShellMenuButton", props: [
      { name: "label", type: "string", default: "\"Open navigation\"", description: "Names the button while it opens the drawer." },
      { name: "sidebarLabel", type: "string", default: "\"Sidebar\"", description: "Names the button while it hides and shows a collapsible sidebar. Its expanded state says which." },
      { name: "...props", type: "IconButtonProps", description: "IconButton props, `xstyle` included, except `aria-label` and `children`." },
    ] },
  ],
  notes: [
    "Widths are measured from the frame itself. At 1100px and below the side panel moves under the content; at 900px the sidebar moves into a drawer; at 640px the rail joins it.",
    "The drawer renders a second copy of the rail and sidebar, so keep their current page and handlers in your own state.",
    "In a collapsible frame the sidebar folds away over the base duration, and is inert while hidden so it leaves the tab order. Reduced motion skips the fold.",
    "Following a link or choosing a page closes the drawer. Escape closes it too, and focus returns to the menu button.",
    "In a flush frame, give Tabs placed first in the content `flush`: their strip stays at the top as the page scrolls and the panels run edge to edge.",
    "The content is padded like shadcn's dashboard: 16px in a narrow frame, 24px between blocks and above and below them from 768px, and 24px at the sides from 1024px.",
    "At 640px and below the status bar's side padding tightens with the content's, through `--wlkr-status-bar-gutter`.",
    "The first Tab stop is a skip link to the content. The header, navigation, main, complementary and footer landmarks come from the parts.",
  ],
  related: ["app-header", "nav-rail", "sidebar", "side-panel", "status-bar", "sheet"],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/icon-button.json", "https://ui.wlkr.si/r/sheet.json"],
  system: true,
}
