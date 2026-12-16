import * as stylex from "@stylexjs/stylex"
import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

const layout = stylex.create({ column: { maxWidth: "20rem" } })

export function AccordionDemo() {
  return (
    <Accordion variant="contained" defaultValue="billing" xstyle={layout.column}>
      <AccordionItem value="billing" title="Billing">Invoices are sent on the first of each month.</AccordionItem>
      <AccordionItem value="members" title="Members" meta="8">Admins invite people from workspace settings.</AccordionItem>
      <AccordionItem value="exports" title="Exports">Download any project as CSV or JSON.</AccordionItem>
    </Accordion>
  )
}
