import { Button } from "@/registry/wlkr/button"
import { Tooltip } from "@/registry/wlkr/tooltip"

export default function TooltipSides() {
  return <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--wlkr-space-2)" }}>
    {(["top", "right", "bottom", "left"] as const).map(side => <Tooltip key={side} side={side} label={`On the ${side}`}>
      <Button variant="secondary">{side}</Button>
    </Tooltip>)}
  </div>
}
