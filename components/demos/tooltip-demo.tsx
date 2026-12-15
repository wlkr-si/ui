import { Archive, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"

const actions = [["Rename", Pencil], ["Archive", Archive], ["Delete", Trash2]] as const

export function TooltipDemo() {
  return <TooltipProvider>
    <div className="flex justify-center gap-1">
      {actions.map(([label, Icon]) => <Tooltip key={label} label={label}>
        <Button variant="secondary" size="icon" aria-label={label}><Icon aria-hidden="true" /></Button>
      </Tooltip>)}
    </div>
  </TooltipProvider>
}
