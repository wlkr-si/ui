import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

export default function PopoverSides() {
  return <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--wlkr-space-2)" }}>
    {(["top", "right", "bottom", "left"] as const).map(side => <Popover key={side} side={side} aria-label={`Opens ${side}`} trigger={<Button variant="secondary">{side}</Button>}>
      Opens {side}
    </Popover>)}
  </div>
}
