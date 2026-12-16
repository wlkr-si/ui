import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "App header",
  category: "navigation",
  order: 41,
  description: "The top bar: where you are, search in the middle, a few tools and the account.",
  summary: "An application header with a home link, a centred search slot, an arrow-key toolbar of icon buttons with unread dots and an account button, which reflows to two rows on a phone.",
  keywords: ["header", "top bar", "app bar", "toolbar", "account", "search", "banner"],
  since: "0.29.0",
  stage: "fill",
  usage: `import { Bell } from "lucide-react"
import { AppHeader, AppHeaderAccount, AppHeaderTool } from "@/components/wlkr/app-header"

<AppHeader
  home={{ label: "Northline", href: "/" }}
  search={<CommandMenu variant="inline" items={items} />}
  tools={<AppHeaderTool label="Notifications" unread><Bell aria-hidden="true" /></AppHeaderTool>}
  account={<AppHeaderAccount name="Avery Quinn" />}
/>`,
  examples: [
    { id: "default", title: "Default", description: "Home link, search, two tools and the account. Narrow it and the account keeps only its avatar, then search takes its own row.", stage: "fill" },
    { id: "minimal", title: "Minimal", description: "Only `home` is required.", stage: "fill" },
    { id: "unread", title: "Unread dots", description: "`unread` adds a dot and says so in the button name. Pass a string to give the number.", stage: "fill" },
    { id: "trail", title: "Trail", description: "`trail` puts breadcrumbs after the home link, so the header says where the reader is. Long trails end in an ellipsis before the home name does.", stage: "fill" },
    { id: "account", title: "Account", description: "The account button is a trigger for a Popover or Menu.", stage: "fill" },
  ],
  api: [
    { title: "AppHeader", props: [
      { name: "home", type: "{ label, href, icon?, onSelect? }", description: "The home link." },
      { name: "trail", type: "ReactNode", description: "Where the reader is, after the home link, usually `Crumbs` with `truncate`. It gives way first when space is short and hides at 640px and below." },
      { name: "search", type: "ReactNode", description: "The centre slot, up to 360px wide. A field that sets its own width, such as an inline `CommandMenu`, fills it when given `xstyle` with `width: \"100%\"`." },
      { name: "tools", type: "ReactNode", description: "AppHeaderTool buttons." },
      { name: "account", type: "ReactNode", description: "The far end, usually an AppHeaderAccount in a Popover." },
      { name: "toolsLabel", type: "string", default: "\"Utilities\"", description: "Names the toolbar." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the header sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"header\">", description: "Native header props and ref pass through, except `style`. `className` is added after the header's own classes, which win any conflict." },
    ] },
    { title: "AppHeaderTool", props: [
      { name: "label", type: "string", description: "Names the button and fills its tooltip." },
      { name: "children", type: "ReactNode", description: "The icon." },
      { name: "unread", type: "boolean | string", default: "false", description: "Shows a dot. A string replaces “unread” in the name." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the button sits: margins, flex and grid placement." },
      { name: "...props", type: "React.ComponentProps<\"button\">", description: "Native button props pass through to the IconButton, except `style` and `aria-label`, which comes from `label`." },
    ] },
    { title: "AppHeaderAccount", props: [
      { name: "name", type: "string", description: "Shown beside the avatar, and the button name." },
      { name: "src", type: "string", description: "Avatar image." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the button sits: margins, width, flex and grid placement." },
      { name: "...props", type: "React.ComponentProps<\"button\">", description: "Native button props and ref pass through, except `style`. `className` is added after the button's own classes, which win any conflict. `type` defaults to `button`." },
    ] },
  ],
  notes: [
    "The toolbar is one Tab stop. Left, Right, Home and End move between tools.",
    "It renders a `<header>`, which is the banner landmark when it is not inside other sectioning content.",
    "Inside an AppShell it shows the drawer button once the sidebar or rail has folded away.",
  ],
  related: ["app-shell", "crumbs", "command-menu", "popover", "icon-button", "avatar"],
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json", "https://ui.wlkr.si/r/app-shell.json", "https://ui.wlkr.si/r/avatar.json", "https://ui.wlkr.si/r/badge.json", "https://ui.wlkr.si/r/icon-button.json", "https://ui.wlkr.si/r/tooltip.json"],
  system: true,
}
