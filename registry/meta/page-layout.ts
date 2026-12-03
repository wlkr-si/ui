import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Page layout",
  category: "navigation",
  order: 46,
  description: "The body of an app page: a heading, stacked blocks and a pair of columns that fold when space runs short.",
  summary: "A page body with a heading row, gutter-spaced blocks and a two to one column pair that reflow by the page's own width.",
  keywords: ["page", "layout", "heading", "columns", "dashboard", "grid"],
  since: "0.29.0",
  stage: "fill",
  usage: `import { PageColumns, PageHeader, PageLayout } from "@/components/wlkr/page-layout"

<PageLayout>
  <PageHeader title="Overview" actions={<Button variant="outline">Export</Button>} />
  <PageColumns>
    <Card>…</Card>
    <Card>…</Card>
  </PageColumns>
</PageLayout>`,
  examples: [
    { id: "default", title: "Default", description: "A heading with an action above a wide and a narrow block.", stage: "fill" },
  ],
  api: [
    { title: "PageLayout", props: [
      { name: "children", type: "ReactNode", description: "The page's blocks, stacked with the layout gutter. A Stats grid inside shows two or four tiles across by the page's width." },
      { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native props pass through; `className` is merged." },
    ] },
    { title: "PageHeader", props: [
      { name: "title", type: "ReactNode", description: "Required. Renders the page's h1." },
      { name: "actions", type: "ReactNode", description: "Controls that act on the whole page, at the end of the row." },
    ] },
    { title: "PageColumns", props: [
      { name: "children", type: "ReactNode", description: "Two blocks. The first takes two thirds from 640px of page width, and they stack below that." },
    ] },
  ],
  notes: [
    "Inside an AppShell with `flush` the layout pads itself with the layout gutter; otherwise the surrounding frame or page does the padding.",
    "Widths are measured from the layout itself, so it reflows the same in a preview as on a page.",
  ],
  related: ["app-shell", "card", "stat"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  system: true,
}
