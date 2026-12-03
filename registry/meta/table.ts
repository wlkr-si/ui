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
      { name: "...props", type: 'React.ComponentProps<"table">', description: "Native table props and ref pass through to the table element." },
    ] },
    { title: "TableHead and TableCell", props: [
      { name: "numeric", type: "boolean", default: "false", description: "End-aligns tabular figures. Set it on both the numeric heading and its cells." },
      { name: "scope", type: '"col" | "row" | "colgroup" | "rowgroup"', default: '"col"', description: "TableHead only. Use row for a header that identifies a record." },
    ] },
  ],
  notes: [
    "TableHeader, TableBody, TableFooter, TableRow and TableCaption pass native props through to their corresponding HTML elements.",
    "Put TableCaption first inside Table. It renders as a note below the rows.",
  ],
  related: ["stat", "badge"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json"],
  system: true,
}
