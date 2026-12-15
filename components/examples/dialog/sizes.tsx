import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"

export default function DialogSizes() {
  return <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--wlkr-space-2)" }}>
    {(["sm", "default", "lg"] as const).map(size => <Dialog
      key={size}
      size={size}
      trigger={<Button variant="secondary">{size}</Button>}
      title="Invite people"
      description="They get an email with a link to join."
      footer={<DialogClose asChild><Button>Done</Button></DialogClose>}
    />)}
  </div>
}
