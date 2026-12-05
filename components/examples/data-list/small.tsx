import { DataList, DataListItem } from "@/registry/wlkr/data-list"

export default function DataListSmall() {
  return <div className="w-full" style={{ maxInlineSize: 300 }}>
    <DataList size="sm">
      <DataListItem label="Branch" mono>main</DataListItem>
      <DataListItem label="Commit" mono>cae9909</DataListItem>
      <DataListItem label="Author">Mara Lindqvist</DataListItem>
    </DataList>
  </div>
}
