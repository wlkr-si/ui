import type { BlockMeta } from "@/lib/component-meta"

export const meta: BlockMeta = {
  name: "Dashboard",
  kind: "dashboard",
  description: "An app dashboard with navigation, metrics, charts, activity and a side panel",
  featured: true,
  height: 900,
  summary: "An app dashboard with navigation, search, open view tabs, metrics, charts, activity and a side panel, from desktop to phone.",
  since: "0.29.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  components: ["action-list", "app-header", "app-shell", "avatar", "button", "card", "chart-card", "checklist", "command-menu", "feed", "input", "line-chart", "menu", "nav-rail", "page-layout", "popover", "ranked-bars", "select", "shortcut", "side-panel", "sidebar", "sparkline", "stat", "status-bar", "status-dot", "table", "tabs"],
  files: [
    { path: "page.tsx", type: "registry:page", target: "app/dashboard/page.tsx" },
    { path: "dashboard.tsx", type: "registry:component", target: "app/dashboard/dashboard.tsx" },
    { path: "overview.tsx", type: "registry:component", target: "app/dashboard/overview.tsx" },
    { path: "list-view.tsx", type: "registry:component", target: "app/dashboard/list-view.tsx" },
    { path: "context-panel.tsx", type: "registry:component", target: "app/dashboard/context-panel.tsx" },
    { path: "shortcuts.tsx", type: "registry:component", target: "app/dashboard/shortcuts.tsx" },
    { path: "data.ts", type: "registry:file", target: "app/dashboard/data.ts" },
  ],
}
