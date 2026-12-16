"use client"

import * as React from "react"
import { Picker } from "@/registry/wlkr/picker"

const fonts = [
  { label: "Sans", options: [{ value: "geist", label: "Geist" }, { value: "inter", label: "Inter" }] },
  { label: "Serif", options: [{ value: "newsreader", label: "Newsreader" }] },
]

export function PickerDemo() {
  const [size, setSize] = React.useState("15")
  const [font, setFont] = React.useState("geist")
  return <div className="flex justify-center">
    <div style={{ display: "grid", gap: 4, inlineSize: 192 }}>
      <Picker label="Body" value={font} onValueChange={setFont} options={fonts} />
      <Picker label="Size" value={size} onValueChange={setSize} options={[
  { value: "14", label: "14px" },
  { value: "15", label: "15px" },
  { value: "16", label: "16px" },
  { value: "18", label: "18px" },
]} />
    </div>
  </div>
}
