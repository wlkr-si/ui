import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

export default function AccordionContained() {
  return (
    <Accordion variant="contained" defaultValue="deploys" style={{ maxInlineSize: "26rem" }}>
      <AccordionItem value="deploys" title="Deploys" meta="12">Every push to main ships to production after checks pass.</AccordionItem>
      <AccordionItem value="domains" title="Domains" meta="3">Add a domain, point its records at the project and it is live within a minute.</AccordionItem>
      <AccordionItem value="archive" title="Archive" disabled>Archived projects are read only.</AccordionItem>
    </Accordion>
  )
}
