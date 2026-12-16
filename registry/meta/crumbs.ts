import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Crumbs",
  category: "navigation",
  description: "Where you are, written like a path. The current page holds the caret.",
  summary: "A breadcrumb trail with slash separators, an optional blinking block caret on the current page, a collapsible middle and a one-line mode for headers.",
  system: true,
  examples: [
    { id: "default", title: "Default", description: "Earlier levels link back; the current page is the last item and carries the caret." },
    { id: "collapsed", title: "Collapsed middle", description: "Past `max` items the middle folds into a … button that shows the full trail in place." },
    { id: "plain", title: "Plain", description: "Turn the caret off and change the separator where the trail sits among other controls." },
    { id: "truncate", title: "One line", description: "`truncate` keeps the trail to one line and ends long labels in an ellipsis, for a header or toolbar." },
  ],
  keywords: ["breadcrumb", "breadcrumbs", "path", "trail", "navigation", "hierarchy", "location"],
  since: "0.24.0",
  usage: `import { Crumbs } from "@/components/wlkr/crumbs"
import Link from "next/link"

<Crumbs
  items={[
    { label: "wlkr", href: "/" },
    { label: "studio", href: "/studio" },
    { label: "projects", href: "/studio/projects" },
    { label: "pixels", href: "/studio/projects/pixels" },
    { label: "dither.ts" },
  ]}
  renderLink={(item, props) => <Link {...props} />}
/>

<Crumbs items={[{ label: "docs", href: "/docs" }, { label: "crumbs" }]} separator=">" caret={false} />`,
  api: [{
    props: [
      { name: "items", type: "{ label: string; href?: string }[]", description: "The trail from root to the current page. The last item is the current page and is never a link." },
      { name: "max", type: "number", default: "4", description: "Most items shown before the middle collapses into a … button. Keeps the first item and the last max − 1." },
      { name: "separator", type: "React.ReactNode", default: `"/"`, description: "Drawn between items and hidden from assistive technology." },
      { name: "caret", type: "boolean", default: "true", description: "Blinking block caret after the current page." },
      { name: "truncate", type: "boolean", default: "false", description: "Keeps the trail on one line and ends long labels in an ellipsis. The full label stays in the title." },
      { name: "renderLink", type: "(item, props: { href, className, children }) => React.ReactNode", description: "Render a router link. Spread the props onto it to keep the styling; `className` carries the link's StyleX classes." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the trail sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: 'React.ComponentProps<"nav">', description: "Native nav props pass through, except `style`. `className` is added after the trail's own classes, which win any conflict." },
    ],
  }],
  notes: [
    "Renders a nav labelled Breadcrumb around an ordered list, with aria-current=\"page\" on the last item.",
    "The … button is a real button with aria-expanded; activating it shows the full trail in place and moves focus to the first revealed link.",
    "Items without an href render as plain text; the separator and caret are hidden from screen readers.",
    "Reduced motion stops the caret blink and the stepped underline draw.",
    "The trail wraps at narrow widths rather than truncating labels, unless `truncate` is set.",
  ],
  related: ["pager", "file-tree", "text-link"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
}
