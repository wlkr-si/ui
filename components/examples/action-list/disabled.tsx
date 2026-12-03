import { ChartNoAxesColumn } from "lucide-react"
import { ActionList } from "@/registry/wlkr/action-list"

export default function ActionListDisabled() {
  return <div className="w-full" style={{ maxInlineSize: 320 }}>
    <ActionList items={[
      { id: "explain", icon: <ChartNoAxesColumn />, label: "Explain this chart", disabled: true },
    ]} />
  </div>
}
