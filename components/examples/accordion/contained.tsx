import * as stylex from "@stylexjs/stylex"
import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

const layout = stylex.create({ column: { maxWidth: "26rem" } })

export default function AccordionContained() {
  return (
    <Accordion variant="contained" defaultValue="deploys" xstyle={layout.column}>
      <AccordionItem value="deploys" title="Deploys" meta="12">Every push to main ships to production after checks pass.</AccordionItem>
      <AccordionItem value="domains" title="Domains" meta="3">Add a domain, point its records at the project and it is live within a minute.</AccordionItem>
      <AccordionItem value="archive" title="Archive" disabled>Archived projects are read only.</AccordionItem>
    </Accordion>
  )
}
