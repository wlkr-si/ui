import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/wlkr/table"

export default function TableDefault() {
  return <div className="w-full min-w-0">
    <Table>
      <TableHeader>
        <TableRow><TableHead>Project</TableHead><TableHead>Owner</TableHead></TableRow>
      </TableHeader>
      <TableBody>
        <TableRow><TableHead scope="row">Dashboard</TableHead><TableCell>Mina Chen</TableCell></TableRow>
        <TableRow><TableHead scope="row">Docs</TableHead><TableCell>Sam Lee</TableCell></TableRow>
        <TableRow><TableHead scope="row">Onboarding</TableHead><TableCell>Alex Rivera</TableCell></TableRow>
      </TableBody>
    </Table>
  </div>
}
