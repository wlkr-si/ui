import { DataList, DataListItem } from "@/registry/wlkr/data-list"

export default function DataListVertical() {
  return <div className="w-full" style={{ maxInlineSize: 360 }}>
    <DataList orientation="vertical" className="grid-cols-2">
      <DataListItem label="Region">Frankfurt</DataListItem>
      <DataListItem label="Plan">Team</DataListItem>
      <DataListItem label="Deploys" tabular>1,284</DataListItem>
      <DataListItem label="Uptime" tabular>99.98%</DataListItem>
    </DataList>
  </div>
}
