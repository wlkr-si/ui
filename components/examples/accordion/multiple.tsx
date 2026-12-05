import { Accordion, AccordionItem } from "@/registry/wlkr/accordion"

export default function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={["starter", "team"]} style={{ maxInlineSize: "26rem" }}>
      <AccordionItem value="starter" title="Starter" meta="3 seats">One workspace, unlimited projects and seven days of activity history.</AccordionItem>
      <AccordionItem value="team" title="Team" meta="25 seats">Shared views, guest access and ninety days of activity history.</AccordionItem>
      <AccordionItem value="scale" title="Scale" meta="Unlimited">Single sign-on, audit log exports and a named support contact.</AccordionItem>
    </Accordion>
  )
}
