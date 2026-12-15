import { Button } from "@/registry/wlkr/button"
import { Sheet } from "@/registry/wlkr/sheet"

export function SheetDemo() {
  return <div className="flex justify-center">
    <Sheet title="Invoice 0042" trigger={<Button variant="secondary">Open sheet</Button>}>Sent on 3 December. Due in 14 days.</Sheet>
  </div>
}
