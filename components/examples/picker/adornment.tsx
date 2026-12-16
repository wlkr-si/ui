"use client"

import * as React from "react"
import { MoveHorizontal } from "lucide-react"
import { Picker } from "@/registry/wlkr/picker"

export default function PickerAdornment() {
  const [measure, setMeasure] = React.useState("70")
  const [font, setFont] = React.useState("serif")
  return <div style={{ display: "grid", gap: 4, inlineSize: 192 }}>
    <Picker label="Measure" value={measure} onValueChange={setMeasure} adornment={<MoveHorizontal />} options={[
      { value: "60", label: "60ch" }, { value: "70", label: "70ch" }, { value: "80", label: "80ch" },
    ]} />
    <Picker label="Heading" value={font} onValueChange={setFont} adornment={<span style={{ fontFamily: font }}>Aa</span>} options={[
      { value: "sans-serif", label: "Sans" }, { value: "serif", label: "Serif" }, { value: "monospace", label: "Mono" },
    ]} />
  </div>
}
