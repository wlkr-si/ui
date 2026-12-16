import type { ComponentMeta } from "@/lib/component-meta"

export const meta: ComponentMeta = {
  name: "Data list",
  category: "data",
  description: "Labels and their values, lined up. For the details of one record.",
  summary: "A description list with aligned labels, side-by-side or stacked layouts, dividers, and tabular or mono values.",
  keywords: ["data list", "description list", "key value", "details", "properties", "metadata"],
  since: "0.30.0",
  system: true,
  dependencies: ["@stylexjs/stylex"],
  registryDependencies: ["https://ui.wlkr.si/r/theme.json", "https://ui.wlkr.si/r/stylex.json"],
  usage: `import { DataList, DataListItem } from "@/components/wlkr/data-list"

<DataList>
  <DataListItem label="Status">Active</DataListItem>
  <DataListItem label="Invoice" mono>INV-2048</DataListItem>
  <DataListItem label="Owner">Mara Lindqvist</DataListItem>
</DataList>`,
  examples: [
    { id: "default", title: "Side by side", description: "Use it in a side panel or card for the details of one record." },
    { id: "dividers", title: "Dividers", description: "Add dividers when values run to several lines." },
    { id: "vertical", title: "Stacked", description: "Stack labels over values in a narrow column or a grid of facts." },
    { id: "small", title: "Small", description: "Use the small size inside dense panels." },
  ],
  api: [
    { title: "DataList", props: [
      { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Labels beside or above their values." },
      { name: "size", type: '"sm" | "default"', default: '"default"', description: "Text size and row spacing." },
      { name: "dividers", type: "boolean", description: "Draws a hairline between rows." },

      { name: "ledger", type: "boolean", description: "Names on the left and values against the right edge, with figures lined up: for receipts, totals and ledgers." },
      { name: "xstyle", type: "LayoutStyles", description: "StyleX styles for where the list sits: margins, width, flex and grid placement. Nothing that changes its look." },
      { name: "...props", type: 'React.ComponentProps<"dl">', description: "Native dl props and ref pass through, except `style`. `className` is added after the list's own classes, which win any conflict." },
    ] },
    { title: "DataListItem", props: [
      { name: "label", type: "ReactNode", description: "The name of the value." },
      { name: "children", type: "ReactNode", description: "The value. Text, a badge, a link or anything else." },
      { name: "tabular", type: "boolean", description: "Keeps the page font and lines the figures up, for amounts, counts and dates." },
      { name: "mono", type: "boolean", description: "Sets the value in mono, for ids, hashes and code." },
      { name: "...props", type: 'React.ComponentProps<"div">', description: "Native div props pass through to the row, except `style`." },
    ] },
  ],
  notes: ["It renders a real dl with dt and dd pairs, so screen readers pair each label with its value.", "Long values wrap inside their column instead of pushing the labels."],
  related: ["table", "side-panel", "card", "stat"],
}
