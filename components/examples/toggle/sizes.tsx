import { Bell } from "lucide-react"
import { Toggle } from "@/registry/wlkr/toggle"

export default function ToggleSizes() {
  return <div className="flex items-center gap-[var(--wlkr-space-2)]">
    <Toggle size="xs" variant="outline" defaultPressed><Bell /> Extra small</Toggle>
    <Toggle size="sm" variant="outline" defaultPressed><Bell /> Small</Toggle>
    <Toggle variant="outline" defaultPressed><Bell /> Default</Toggle>
    <Toggle size="lg" variant="outline" defaultPressed><Bell /> Large</Toggle>
  </div>
}
