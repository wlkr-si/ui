import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const

/** Popover on every side and alignment, with and without a title, for the System page. */
export default function PopoverBoard() {
  return <>
    <div className="sys-board-row"><code>side</code><div>
      {sides.map(side => <Popover key={side} side={side} title="Storage" trigger={<Button variant="secondary">{side}</Button>}>4.2 of 10 GB used</Popover>)}
    </div></div>
    <div className="sys-board-row"><code>align</code><div>
      {aligns.map(align => <Popover key={align} align={align} aria-label="Storage" trigger={<Button variant="secondary">{align}</Button>}>4.2 of 10 GB used</Popover>)}
    </div></div>
    <div className="sys-board-row"><code>states</code><div>
      <Popover flush aria-label="Account" trigger={<Button variant="secondary">Rows</Button>}>
        <div style={{ display: "grid" }}>
          {["Profile", "Settings", "Sign out"].map(label => <Button key={label} variant="ghost" style={{ justifyContent: "flex-start" }}>{label}</Button>)}
        </div>
      </Popover>
      <Popover aria-label="Unavailable" trigger={<Button variant="secondary" disabled>Disabled</Button>}>Unavailable</Popover>
    </div></div>
  </>
}
