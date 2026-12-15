import { DataList, DataListItem } from "@/registry/wlkr/data-list"

export default function DataListDividers() {
  return <div className="w-full" style={{ maxInlineSize: 360 }}>
    <DataList dividers>
      <DataListItem label="Project">Website refresh</DataListItem>
      <DataListItem label="Summary">New home page, pricing and docs, with the design system rolled out across all three.</DataListItem>
      <DataListItem label="Due" tabular>2027-02-01</DataListItem>
    </DataList>
  </div>
}
