import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"

export default function TableOverflow() {
  return <div className="w-full min-w-0">
    <Table scrollLabel="Monthly workspace activity" className="whitespace-nowrap">
      <TableHeader>
        <TableRow>
          <TableHead>Workspace</TableHead><TableHead numeric>Members</TableHead><TableHead numeric>Active projects</TableHead><TableHead numeric>Open requests</TableHead><TableHead numeric>Completed requests</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">Design operations</TableHead><TableCell numeric>28</TableCell><TableCell numeric>12</TableCell><TableCell numeric>8</TableCell><TableCell numeric>132</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">Product engineering</TableHead><TableCell numeric>46</TableCell><TableCell numeric>18</TableCell><TableCell numeric>21</TableCell><TableCell numeric>255</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
}
