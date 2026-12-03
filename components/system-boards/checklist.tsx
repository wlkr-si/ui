import { ChecklistDemo } from "@/components/demos/checklist-demo"
import ChecklistLinksAndButtons from "@/components/examples/checklist/links-and-buttons"

export default function ChecklistBoard() {
  return <>
    <div className="sys-board-row"><code>checkboxes</code><div><ChecklistDemo /></div></div>
    <div className="sys-board-row"><code>static, link and button</code><div><ChecklistLinksAndButtons /></div></div>
  </>
}
