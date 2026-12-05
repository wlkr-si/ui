import { AlignCenter, AlignLeft, Bold, Italic, Pin, Underline } from "lucide-react"
import { Toggle } from "@/registry/wlkr/toggle"

export function ToggleDemo() {
  return <div className="flex flex-wrap items-center justify-center gap-[var(--wlkr-space-3)]">
    <div className="flex gap-[var(--wlkr-space-1)]">
      <Toggle aria-label="Bold" defaultPressed><Bold /></Toggle>
      <Toggle aria-label="Italic"><Italic /></Toggle>
      <Toggle aria-label="Underline" defaultPressed><Underline /></Toggle>
      <Toggle aria-label="Align left"><AlignLeft /></Toggle>
      <Toggle aria-label="Align centre"><AlignCenter /></Toggle>
    </div>
    <Toggle variant="outline" defaultPressed><Pin /> Pinned</Toggle>
  </div>
}
