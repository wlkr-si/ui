import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

export function AccordionDemo() {
  return (
    <Accordion variant="contained" defaultValue="billing" style={{ maxInlineSize: "20rem" }}>
      <AccordionItem value="billing" title="Billing">Invoices are sent on the first of each month.</AccordionItem>
      <AccordionItem value="members" title="Members" meta="8">Admins invite people from workspace settings.</AccordionItem>
      <AccordionItem value="exports" title="Exports">Download any project as CSV or JSON.</AccordionItem>
    </Accordion>
  )
}
