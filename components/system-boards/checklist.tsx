import * as stylex from "@stylexjs/stylex"
import { ChecklistDemo } from "@/components/demos/checklist-demo"
import ChecklistLinksAndButtons from "@/components/examples/checklist/links-and-buttons"
import { Checklist } from "@/registry/wlkr/checklist"

const styles = stylex.create({ narrow: { maxWidth: "16rem" } })

export default function ChecklistBoard() {
  return <>
    <div className="sys-board-row"><code>checkboxes</code><div><ChecklistDemo /></div></div>
    <div className="sys-board-row"><code>static, link and button</code><div><ChecklistLinksAndButtons /></div></div>
    <div className="sys-board-row"><code>wrapped label</code><div>
      <Checklist xstyle={styles.narrow} items={[{ id: "long", label: "Send the signed agreement to the accounts team before the end of the month", done: true, href: "#" }]} />
    </div></div>
    <div className="sys-board-row"><code>empty</code><div><Checklist items={[]} /></div></div>
  </>
}
