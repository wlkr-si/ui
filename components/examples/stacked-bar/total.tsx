import { StackedBar } from "@/registry/wlkr/stacked-bar"

export default function StackedBarTotal() {
  return <div className="w-full" style={{ maxInlineSize: 340 }}>
    <StackedBar label="Storage" total={100} format={value => `${value} GB`} segments={[{ name: "Recordings", value: 42 }, { name: "Scores", value: 18 }, { name: "Backups", value: 9 }]} />
  </div>
}
