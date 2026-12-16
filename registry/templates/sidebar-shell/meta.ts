import type { BlockMeta } from "@/lib/component-meta"

export const meta: BlockMeta = {
  name: "Sidebar shell",
  kind: "sidebar",
  description: "An app frame with a grouped sidebar that hides, a header with breadcrumbs and an empty page",
  featured: true,
  height: 760,
  summary: "An app frame to build in: a grouped sidebar that hides on wide screens and opens as a sheet on a phone, a header with breadcrumbs, search and the account, and an empty page ready to fill.",
  since: "0.32.0",
  system: true,
  dependencies: ["lucide-react", "@stylexjs/stylex"],
  components: ["app-header", "app-shell", "button", "command-menu", "crumbs", "empty-state", "menu", "page-layout", "sidebar"],
  files: [
    { path: "page.tsx", type: "registry:page", target: "app/sidebar-shell/page.tsx" },
    { path: "sidebar-shell.tsx", type: "registry:component", target: "app/sidebar-shell/sidebar-shell.tsx" },
    { path: "data.ts", type: "registry:file", target: "app/sidebar-shell/data.ts" },
  ],
}
