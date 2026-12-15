import { Button } from "@/registry/wlkr/button"
import { Sheet } from "@/registry/wlkr/sheet"

export default function SheetSides() {
  return <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--wlkr-space-2)" }}>
    {(["left", "right", "top", "bottom"] as const).map(side => <Sheet key={side} side={side} title="Filters" trigger={<Button variant="secondary">{side}</Button>}>
      Slides from the {side}.
    </Sheet>)}
  </div>
}
