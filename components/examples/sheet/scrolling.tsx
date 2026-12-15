import { Button } from "@/registry/wlkr/button"
import { Sheet, SheetClose } from "@/registry/wlkr/sheet"

const releases = Array.from({ length: 40 }, (_, index) => `Version 1.${40 - index}`)

export default function SheetScrolling() {
  return <Sheet title="Releases" trigger={<Button variant="secondary">Releases</Button>} footer={<SheetClose asChild><Button>Done</Button></SheetClose>}>
    {releases.map(release => <p key={release}>{release}</p>)}
  </Sheet>
}
