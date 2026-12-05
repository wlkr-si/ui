import AccordionContained from "@/components/examples/accordion/contained"
import AccordionMultiple from "@/components/examples/accordion/multiple"
import AccordionSingle from "@/components/examples/accordion/single"

export default function AccordionBoard() {
  return <>
    <div className="sys-board-row"><code>single</code><div><AccordionSingle /></div></div>
    <div className="sys-board-row"><code>multiple, meta</code><div><AccordionMultiple /></div></div>
    <div className="sys-board-row"><code>contained, disabled</code><div><AccordionContained /></div></div>
  </>
}
