import { Card, CardContent } from "@/registry/wlkr/card"
import { PageHeader, PageLayout } from "@/registry/wlkr/page-layout"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"
import type { View } from "./data"

/** Every view but the overview: its heading over a list. Replace it with your own pages. */
export function ListView({ view }: { view: View }) {
  const title = view.title ?? view.label
  return <PageLayout>
    <PageHeader title={title} />
    <Card>
      <CardContent>
        <Table aria-label={title}>
          <TableHeader>
            <TableRow><TableHead>Name</TableHead><TableHead numeric>Detail</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {view.rows?.map(row => <TableRow key={row.name}><TableCell>{row.name}</TableCell><TableCell numeric>{row.detail}</TableCell></TableRow>)}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  </PageLayout>
}
