import { StackedBar } from "@/registry/wlkr/stacked-bar"

export default function StackedBarOnly() {
  return <div className="w-full" style={{ maxInlineSize: 340 }}>
    <StackedBar hideLegend label="Tasks by state" segments={[{ name: "Done", value: 14 }, { name: "In review", value: 5 }, { name: "Open", value: 8 }]} />
  </div>
}
