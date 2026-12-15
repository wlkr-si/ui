import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"
import { Input } from "@/registry/wlkr/input"

export function DialogDemo() {
  return <div className="flex justify-center">
    <Dialog
      trigger={<Button variant="secondary">Rename file</Button>}
      title="Rename file"
      footer={<>
        <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
        <DialogClose asChild><Button>Save</Button></DialogClose>
      </>}
    >
      <div className="grid"><Input aria-label="File name" defaultValue="cover.svg" /></div>
    </Dialog>
  </div>
}
