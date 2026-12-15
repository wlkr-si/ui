import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

export default function PopoverAlign() {
  return <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--wlkr-space-2)" }}>
    {(["start", "center", "end"] as const).map(align => <Popover key={align} align={align} aria-label={`Aligned ${align}`} trigger={<Button variant="secondary">{align}</Button>}>
      Aligned {align}
    </Popover>)}
  </div>
}
