import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Table",
  category: "data",
  description: "Compare records in rows and columns, with optional totals and a caption.",
  summary: "A native HTML table with headers, numeric alignment, totals and horizontal scrolling.",
  keywords: ["table", "data", "rows", "columns", "numeric", "totals"],
  since: "0.29.0",
  usage: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/wlkr/table"

<Table>
  <TableHeader>
    <TableRow><TableHead>Project</TableHead><TableHead>Owner</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>Dashboard</TableCell><TableCell>Mina Chen</TableCell></TableRow>
  </TableBody>
</Table>`,
  examples: [
    { id: "default", title: "Records", description: "Use a column header for each field and a row header for the field that identifies a record." },
    { id: "totals", title: "Totals", description: "Align numbers to the end of the column and use a footer row for totals." },
    { id: "overflow", title: "Wide table", description: "Name the scroll region when a wide table needs to stay usable on a small screen." },
  ],
  api: [
    { title: "Table", props: [
      { name: "scrollLabel", type: "string", description: "Names the horizontal scroll region and adds it to the keyboard tab order." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the table's scroll container sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: 'React.ComponentProps<"table">', description: "Native table props and ref pass through to the table element, except `style`. `className` is added after the table's own classes, which win any conflict." },
    ] },
    { title: "TableEmpty", props: [
      { name: "colSpan", type: "number", description: "The number of columns the row spans. Match the header." },
      { name: "children", type: "ReactNode", description: "What the empty table says, such as No items." },
      { name: "Native props and ref", type: 'React.ComponentProps<"td">', description: "Native td props and ref pass through to the cell, except `style`." },
    ] },
    { title: "TableHead and TableCell", props: [
      { name: "numeric", type: "boolean", default: "false", description: "End-aligns tabular figures. Set it on both the numeric heading and its cells." },
      { name: "scope", type: '"col" | "row" | "colgroup" | "rowgroup"', default: '"col"', description: "TableHead only. Use row for a header that identifies a record." },
    ] },
  ],
  notes: [
    "TableHeader, TableBody, TableFooter, TableRow and TableCaption pass native props, except `style`, through to their corresponding HTML elements. `className` is added after each part's own classes.",
    "Put TableCaption first inside Table. It renders as a note below the rows.",
    "TableEmpty is one full-width row with muted text. Put it in a TableBody in place of the rows when there is nothing to show.",
    "Words in non-numeric cells keep a minimum width, so a wide table scrolls sideways instead of squeezing its text.",
  ],
  related: ["stat", "badge"],
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  system: true,
}
