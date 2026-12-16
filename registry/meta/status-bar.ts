import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Status bar",
  category: "navigation",
  order: 45,
  description: "The thin strip at the bottom: how things are on one side, a few links on the other.",
  summary: "A footer strip with a status on one side and links and a version on the other, staying on one line when narrow: the status truncates and the links scroll sideways.",
  keywords: ["status bar", "footer", "links", "version", "contentinfo"],
  since: "0.29.0",
  stage: "fill",
  usage: `import { StatusBar, StatusBarLink } from "@/components/wlkr/status-bar"

<StatusBar status="All systems normal" meta="v1.0">
  <StatusBarLink href="/docs">Docs</StatusBarLink>
</StatusBar>`,
  examples: [
    { id: "default", title: "Default", description: "A status, two links and a version.", stage: "fill" },
    { id: "popover", title: "Popover link", description: "A link without `href` is a button, so it can open a Popover.", stage: "fill" },
  ],
  api: [
    { title: "StatusBar", props: [
      { name: "status", type: "ReactNode", description: "The near side, usually a StatusDot with words." },
      { name: "children", type: "ReactNode", description: "StatusBarLink items." },
      { name: "meta", type: "ReactNode", description: "Quiet text after the links." },
      { name: "label", type: "string", default: "\"Footer\"", description: "Names the link navigation." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the bar sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"footer\">", description: "Native footer props and ref pass through, except `style`. `className` is added after the bar's own classes, which win any conflict." },
    ] },
    { title: "StatusBarLink", props: [
      { name: "href", type: "string", description: "Renders a link. Without it, a button." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the link sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"a\">", description: "Native props pass through, except `style`. `className` is added after the link's own classes, which win any conflict." },
    ] },
  ],
  notes: [
    "It renders a `<footer>`, which is the contentinfo landmark when it is not inside other sectioning content.",
    "Links use the extra small control size, 24px tall.",
    "It stays one line tall. On a narrow screen the status truncates, the links scroll sideways and fade at any edge with links beyond it, and the version never wraps.",
    "Give a StatusDot in `status` its `truncate` prop, so a long status ends in an ellipsis.",
    "The side padding reads `--wlkr-status-bar-gutter` and is 12px without it, so a frame such as AppShell can line the bar up with its own gutter.",
  ],
  related: ["app-shell", "status-dot", "popover"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
