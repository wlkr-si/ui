import { StackedBar } from "@/registry/wlkr/stacked-bar"

export default function StackedBarDefault() {
  return <div className="w-full" style={{ maxInlineSize: 340 }}>
    <StackedBar label="Visits by source" segments={[{ name: "Search", value: 4820 }, { name: "Direct", value: 2610 }, { name: "Newsletter", value: 1340 }, { name: "Social", value: 760 }]} />
  </div>
}
