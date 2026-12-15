import { Badge } from "@/registry/wlkr/badge"
import { DataList, DataListItem } from "@/registry/wlkr/data-list"

export default function DataListDefault() {
  return <div className="w-full" style={{ maxInlineSize: 360 }}>
    <DataList>
      <DataListItem label="Status"><Badge>Active</Badge></DataListItem>
      <DataListItem label="Invoice" mono>INV-2048</DataListItem>
      <DataListItem label="Owner">Mara Lindqvist</DataListItem>
      <DataListItem label="Renews" tabular>2027-01-14</DataListItem>
      <DataListItem label="Amount" tabular>$1,240.00</DataListItem>
    </DataList>
  </div>
}
