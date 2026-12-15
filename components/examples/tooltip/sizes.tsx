import { Plus } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Tooltip } from "@/registry/wlkr/tooltip"

export default function TooltipSizes() {
  return <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "var(--wlkr-space-2)" }}>
    {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map(size => <Tooltip key={size} label="Add">
      <Button variant="secondary" size={size} aria-label="Add"><Plus aria-hidden="true" /></Button>
    </Tooltip>)}
  </div>
}
