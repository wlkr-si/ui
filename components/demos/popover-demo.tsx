import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

export function PopoverDemo() {
  return <div className="flex justify-center">
    <Popover trigger={<Button variant="secondary">Storage</Button>} title="Storage">4.2 of 10 GB used</Popover>
  </div>
}
