import { User } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"
import { Tooltip } from "@/registry/wlkr/tooltip"

export default function TooltipPopover() {
  return <Popover title="Sam Rivera" trigger={<Tooltip label="Account">
    <Button variant="secondary" size="icon" aria-label="Account"><User aria-hidden="true" /></Button>
  </Tooltip>}>
    Administrator
  </Popover>
}
