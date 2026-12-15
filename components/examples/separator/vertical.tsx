import { Button } from "@/registry/wlkr/button"
import { Separator } from "@/registry/wlkr/separator"

export default function SeparatorVertical() {
  return <div className="flex items-center gap-[var(--wlkr-space-2)]">
    <Button variant="ghost">Undo</Button>
    <Button variant="ghost">Redo</Button>
    <Separator orientation="vertical" />
    <Button variant="secondary">Share</Button>
  </div>
}
