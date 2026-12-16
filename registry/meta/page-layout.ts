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
  <PageHeader title="Overview" actions={<Button variant="secondary">Export</Button>} />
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
      { name: "children", type: "ReactNode", description: "The page's blocks, stacked with the layout gutter." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the page sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: "React.ComponentProps<\"div\">", description: "Native div props and ref pass through, except `style`. `className` is added after the layout's own classes, which win any conflict." },
    ] },
    { title: "PageHeader", props: [
      { name: "title", type: "ReactNode", description: "Required. Renders the page's h1." },
      { name: "actions", type: "ReactNode", description: "Controls that act on the whole page, at the end of the row." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the heading row sits. Nothing that changes its look." },
    ] },
    { title: "PageColumns", props: [
      { name: "children", type: "ReactNode", description: "Two blocks. The first takes two thirds from 640px of page width, and they stack below that." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the columns sit. Nothing that changes their look." },
    ] },
  ],
  notes: [
    "Inside an AppShell with `flush` the layout pads itself with the layout gutter; otherwise the surrounding frame or page does the padding. Like shadcn's dashboard, the gutter is 16px in a narrow frame, 24px between blocks and above and below them from 768px, and 24px at the sides from 1024px.",
    "Widths are measured from the layout itself, so it reflows the same in a preview as on a page.",
  ],
  related: ["app-shell", "card", "stat"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
