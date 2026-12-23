"use client"

import * as React from "react"
import { SoftCombobox } from "@/components/soft-combobox"
import { CutGlass, wlkrName, wlkrSymbol, type GlassShape } from "@/registry/wlkr/cut-glass"

const leaf: GlassShape = { width: 40, height: 100, paths: ["M20 0C44 30 44 70 20 100C-4 70 -4 30 20 0Z"] }
const shapes: Record<string, { label: string; shape: GlassShape; width: string }> = {
  name: { label: "Name", shape: wlkrName, width: "w-[min(76%,760px)]" },
  symbol: { label: "Symbol", shape: wlkrSymbol, width: "w-[min(48%,220px)]" },
  leaf: { label: "Leaf", shape: leaf, width: "w-[72px]" },
}
const options = Object.entries(shapes).map(([value, { label }]) => ({ value, label }))

export function CutGlassDemo() {
  const [chosen, choose] = React.useState("name")
  const { label, shape, width } = shapes[chosen]
  return <div className="flex w-full flex-col items-start">
    <div className="grid h-[420px] w-full place-items-center overflow-clip">
      <CutGlass key={chosen} label={chosen === "leaf" ? label : "WLKR.SI"} shape={shape} className={width} />
    </div>
    <div className="flex items-center gap-3 px-4 pb-4">
      <span className="text-sm text-muted-foreground">Shape</span>
      <SoftCombobox label="Shape" value={chosen} onChange={choose} options={options} />
    </div>
  </div>
}
