import { Archive } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Tooltip } from "@/registry/wlkr/tooltip"

export default function TooltipDefault() {
  return <Tooltip label="Archive">
    <Button variant="outline" size="icon" aria-label="Archive"><Archive aria-hidden="true" /></Button>
  </Tooltip>
}
