import { Button } from "@/registry/wlkr/button"
import { Separator } from "@/registry/wlkr/separator"

export function SeparatorDemo() {
  return <div className="flex items-center justify-center gap-[var(--wlkr-space-2)]">
    <Button variant="ghost">Preview</Button>
    <Separator orientation="vertical" />
    <Button variant="secondary">Publish</Button>
  </div>
}
