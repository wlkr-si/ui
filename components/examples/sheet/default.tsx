import { Button } from "@/registry/wlkr/button"
import { Sheet } from "@/registry/wlkr/sheet"

export default function SheetDefault() {
  return <Sheet title="Invoice 0042" trigger={<Button variant="secondary">Details</Button>}>
    Sent on 3 December. Due in 14 days.
  </Sheet>
}
