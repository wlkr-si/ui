import { Button } from "@/registry/wlkr/button"
import { Shortcut } from "@/registry/wlkr/shortcut"

export default function ShortcutDisabled() {
  return <Button variant="secondary" disabled>
    Publish
    <Shortcut keys="mod+p" size="sm" disabled />
  </Button>
}
