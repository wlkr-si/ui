import { Bold, Italic, Underline } from "lucide-react"
import { Toggle } from "@/registry/wlkr/toggle"

export default function ToggleDefault() {
  return <div className="flex gap-[var(--wlkr-space-1)]">
    <Toggle aria-label="Bold" defaultPressed><Bold /></Toggle>
    <Toggle aria-label="Italic"><Italic /></Toggle>
    <Toggle aria-label="Underline"><Underline /></Toggle>
  </div>
}
