import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"
import { Input } from "@/registry/wlkr/input"

const sizes = ["sm", "default", "lg"] as const
const done = <>
  <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
  <DialogClose asChild><Button>Save</Button></DialogClose>
</>

/** Every Dialog width and the footer, body and destructive arrangements, for the System page. */
export default function DialogBoard() {
  return <>
    <div className="sys-board-row"><code>size</code><div>
      {sizes.map(size => <Dialog key={size} size={size} trigger={<Button variant="secondary">{size}</Button>} title="Rename file" description="The old name stops working." footer={done}>
        <div style={{ display: "grid" }}><Input aria-label="File name" defaultValue="cover.svg" /></div>
      </Dialog>)}
    </div></div>
    <div className="sys-board-row"><code>states</code><div>
      <Dialog trigger={<Button variant="secondary">Title only</Button>} title="Saved" />
      <Dialog size="sm" trigger={<Button variant="destructive">Destructive</Button>} title="Delete project?" footer={<>
        <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
        <DialogClose asChild><Button variant="destructive">Delete</Button></DialogClose>
      </>} />
      <Dialog trigger={<Button variant="secondary">Long content</Button>} title="Releases" footer={done}>
        {Array.from({ length: 24 }, (_, index) => <p key={index}>Version 1.{24 - index}</p>)}
      </Dialog>
      <Dialog trigger={<Button variant="secondary" disabled>Disabled</Button>} title="Unavailable" />
    </div></div>
  </>
}
