import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"

export default function DialogDestructive() {
  return <Dialog
    size="sm"
    trigger={<Button variant="destructive">Delete project</Button>}
    title="Delete project?"
    description="Its pages and files are removed. This cannot be undone."
    footer={<>
      <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
      <DialogClose asChild><Button variant="destructive">Delete</Button></DialogClose>
    </>}
  />
}
