import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

export default function AccordionSingle() {
  return (
    <Accordion defaultValue="billing" style={{ maxInlineSize: "26rem" }}>
      <AccordionItem value="billing" title="Billing">Invoices are sent on the first of each month to every workspace owner.</AccordionItem>
      <AccordionItem value="members" title="Members">Admins invite people from workspace settings. Guests see only the projects shared with them.</AccordionItem>
      <AccordionItem value="exports" title="Exports">Download any project as CSV or JSON. Large exports arrive by email when they are ready.</AccordionItem>
    </Accordion>
  )
}
