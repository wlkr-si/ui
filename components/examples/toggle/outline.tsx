import { Pin, Star } from "lucide-react"
import { Toggle } from "@/registry/wlkr/toggle"

export default function ToggleOutline() {
  return <div className="flex gap-[var(--wlkr-space-2)]">
    <Toggle variant="outline" defaultPressed><Pin /> Pinned</Toggle>
    <Toggle variant="outline"><Star /> Favourite</Toggle>
  </div>
}
