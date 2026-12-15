import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

export default function PopoverDefault() {
  return <Popover trigger={<Button variant="secondary">Storage</Button>} title="Storage">
    4.2 of 10 GB used
  </Popover>
}
