import { ChartNoAxesColumn, House, Inbox, Settings } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"

const items = [["Home", House], ["Inbox", Inbox], ["Reports", ChartNoAxesColumn], ["Settings", Settings]] as const

export default function TooltipRail() {
  return <TooltipProvider>
    <div style={{ display: "grid", justifyItems: "center", gap: "var(--wlkr-space-1)" }}>
      {items.map(([label, Icon]) => <Tooltip key={label} label={label} side="right">
        <Button variant="ghost" size="icon-lg" aria-label={label}><Icon aria-hidden="true" /></Button>
      </Tooltip>)}
    </div>
  </TooltipProvider>
}
