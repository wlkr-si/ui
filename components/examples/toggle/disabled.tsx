import { Lock } from "lucide-react"
import { Toggle } from "@/registry/wlkr/toggle"

export default function ToggleDisabled() {
  return <div className="flex gap-[var(--wlkr-space-2)]">
    <Toggle variant="outline" disabled><Lock /> Locked</Toggle>
    <Toggle variant="outline" disabled defaultPressed><Lock /> Locked</Toggle>
  </div>
}
