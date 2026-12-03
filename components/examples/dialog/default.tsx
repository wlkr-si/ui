import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"

export default function DialogDefault() {
  return <Dialog
    trigger={<Button variant="outline">Publish</Button>}
    title="Publish page"
    description="Anyone with the link will be able to read it."
    footer={<>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <DialogClose asChild><Button>Publish</Button></DialogClose>
    </>}
  />
}
