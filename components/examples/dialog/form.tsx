import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"
import { Input } from "@/registry/wlkr/input"

export default function DialogForm() {
  return <Dialog
    trigger={<Button variant="secondary">Edit project</Button>}
    title="Edit project"
    footer={<>
      <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
      <DialogClose asChild><Button>Save</Button></DialogClose>
    </>}
  >
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)" }}>
      <Input aria-label="Project name" placeholder="Project name" defaultValue="Field notes" />
      <Input aria-label="Web address" placeholder="Web address" />
    </div>
  </Dialog>
}
