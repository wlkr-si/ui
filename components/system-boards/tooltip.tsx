import { Plus } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"

const sides = ["top", "right", "bottom", "left"] as const
const sizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

/** Tooltip on every side and beside every control size, for the System page. */
export default function TooltipBoard() {
  return <TooltipProvider>
    <div className="sys-board-row"><code>side</code><div>
      {sides.map(side => <Tooltip key={side} side={side} label="Add file"><Button variant="secondary">{side}</Button></Tooltip>)}
    </div></div>
    <div className="sys-board-row"><code>size</code><div>
      {sizes.map(size => <Tooltip key={size} label="Add"><Button variant="secondary" size={size} aria-label="Add"><Plus aria-hidden="true" /></Button></Tooltip>)}
    </div></div>
    <div className="sys-board-row"><code>states</code><div>
      <Tooltip label="A longer label wraps onto a second line once it reaches its widest"><Button variant="secondary">Long label</Button></Tooltip>
    </div></div>
  </TooltipProvider>
}
