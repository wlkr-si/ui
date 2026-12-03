import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"

const releases = Array.from({ length: 40 }, (_, index) => `Version 1.${40 - index}`)

export default function DialogScrolling() {
  return <Dialog
    trigger={<Button variant="outline">Releases</Button>}
    title="Releases"
    footer={<DialogClose asChild><Button>Done</Button></DialogClose>}
  >
    {releases.map(release => <p key={release}>{release}</p>)}
  </Dialog>
}
