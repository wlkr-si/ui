import { Button } from "@/registry/wlkr/button"
import { Input } from "@/registry/wlkr/input"
import { Popover, PopoverClose } from "@/registry/wlkr/popover"

export default function PopoverForm() {
  return <Popover trigger={<Button variant="secondary">Add link</Button>} title="Add link">
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)" }}>
      <Input size="sm" aria-label="Link address" placeholder="Link address" />
      <PopoverClose asChild><Button size="sm">Add</Button></PopoverClose>
    </div>
  </Popover>
}
