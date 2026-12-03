import { Button } from "@/registry/wlkr/button"
import { Input } from "@/registry/wlkr/input"
import { Sheet, SheetClose } from "@/registry/wlkr/sheet"
import { Tooltip } from "@/registry/wlkr/tooltip"

const sides = ["left", "right", "top", "bottom"] as const
const done = <>
  <SheetClose asChild><Button variant="outline">Cancel</Button></SheetClose>
  <SheetClose asChild><Button>Save</Button></SheetClose>
</>

/** Sheet from every edge, plus its footer, rows and hidden-title arrangements, for the System page. */
export default function SheetBoard() {
  return <>
    <div className="sys-board-row"><code>side</code><div>
      {sides.map(side => <Sheet key={side} side={side} title="Filters" trigger={<Button variant="outline">{side}</Button>} footer={done}>
        <Input aria-label="Search" placeholder="Search" />
      </Sheet>)}
    </div></div>
    <div className="sys-board-row"><code>states</code><div>
      <Sheet side="left" flush title="Menu" trigger={<Button variant="outline">Rows</Button>}>
        <div style={{ display: "grid" }}>
          {["Home", "Inbox", "Reports"].map(label => <SheetClose key={label} asChild><Button variant="ghost" size="lg" style={{ justifyContent: "flex-start" }}>{label}</Button></SheetClose>)}
        </div>
      </Sheet>
      <Sheet side="bottom" hideTitle title="Queue" trigger={<Button variant="outline">Hidden title</Button>}>Three exports are waiting.</Sheet>
      <Sheet title="Details" description="Overlays stack inside the sheet." trigger={<Button variant="outline">Nested</Button>}>
        <Tooltip label="Above the sheet"><Button variant="outline">Hover me</Button></Tooltip>
      </Sheet>
      <Sheet title="Unavailable" trigger={<Button variant="outline" disabled>Disabled</Button>} />
    </div></div>
  </>
}
