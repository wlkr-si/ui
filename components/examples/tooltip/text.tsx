import { Button } from "@/registry/wlkr/button"
import { Tooltip } from "@/registry/wlkr/tooltip"

export default function TooltipText() {
  return <Tooltip label="Sends a copy to everyone on the project">
    <Button variant="secondary">Share</Button>
  </Tooltip>
}
