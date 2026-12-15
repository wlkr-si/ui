import { Badge } from "@/registry/wlkr/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/registry/wlkr/card"
import { DataList, DataListItem } from "@/registry/wlkr/data-list"

export function DataListDemo() {
  return <Card className="w-full" style={{ maxInlineSize: 320 }}>
    <CardHeader><CardTitle>Subscription</CardTitle></CardHeader>
    <CardContent>
      <DataList size="sm" dividers>
        <DataListItem label="Status"><Badge>Active</Badge></DataListItem>
        <DataListItem label="Plan">Team, yearly</DataListItem>
        <DataListItem label="Renews" tabular>2027-01-14</DataListItem>
        <DataListItem label="Amount" tabular>$1,240.00</DataListItem>
      </DataList>
    </CardContent>
  </Card>
}
