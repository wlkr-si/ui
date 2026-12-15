import { Button } from "@/registry/wlkr/button"
import { Input } from "@/registry/wlkr/input"
import { Sheet, SheetClose } from "@/registry/wlkr/sheet"

export default function SheetForm() {
  return <Sheet
    title="Edit profile"
    trigger={<Button variant="secondary">Edit profile</Button>}
    footer={<>
      <SheetClose asChild><Button variant="secondary">Cancel</Button></SheetClose>
      <SheetClose asChild><Button>Save</Button></SheetClose>
    </>}
  >
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)" }}>
      <Input aria-label="Name" placeholder="Name" defaultValue="Sam Rivera" />
      <Input aria-label="Email" placeholder="Email" type="email" />
    </div>
  </Sheet>
}
