import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"

export default function TableTotals() {
  return <div className="w-full min-w-0">
    <Table>
      <TableCaption>November 2026</TableCaption>
      <TableHeader>
        <TableRow><TableHead>Channel</TableHead><TableHead numeric>Visits</TableHead><TableHead numeric>Sign-ups</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow><TableHead scope="row">Search</TableHead><TableCell numeric>1,240</TableCell><TableCell numeric>152</TableCell></TableRow>
        <TableRow><TableHead scope="row">Direct</TableHead><TableCell numeric>815</TableCell><TableCell numeric>94</TableCell></TableRow>
      </TableBody>
      <TableFooter>
        <TableRow><TableHead scope="row">Total</TableHead><TableCell numeric>2,055</TableCell><TableCell numeric>246</TableCell></TableRow>
      </TableFooter>
    </Table>
  </div>
}
