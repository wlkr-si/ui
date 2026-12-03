import type { TemplateMeta } from "@/lib/component-meta"

export const meta: TemplateMeta = {
  name: "Dashboard",
  summary: "A dashboard page with four sample metrics in a responsive Stats grid.",
  since: "0.29.0",
  system: true,
  components: ["stat"],
  files: [
    { path: "page.tsx", type: "registry:page", target: "app/dashboard/page.tsx" },
    { path: "metrics.tsx", type: "registry:component", target: "app/dashboard/metrics.tsx" },
    { path: "data.ts", type: "registry:file", target: "app/dashboard/data.ts" },
  ],
}
