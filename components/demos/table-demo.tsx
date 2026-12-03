import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"

export function TableDemo() {
  return <div className="w-full min-w-0">
    <Table>
      <TableHeader>
        <TableRow><TableHead>Project</TableHead><TableHead numeric>Updates</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow><TableHead scope="row">Dashboard</TableHead><TableCell numeric>12</TableCell></TableRow>
        <TableRow><TableHead scope="row">Docs</TableHead><TableCell numeric>8</TableCell></TableRow>
      </TableBody>
    </Table>
  </div>
}
