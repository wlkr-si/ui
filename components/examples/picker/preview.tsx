"use client"

import * as React from "react"
import { Picker } from "@/registry/wlkr/picker"

const leading = [
  { value: "1.4", label: "Tight", hint: "1.4" },
  { value: "1.75", label: "Regular", hint: "1.75" },
  { value: "2.1", label: "Loose", hint: "2.1" },
]

export default function PickerPreview() {
  const [value, setValue] = React.useState("1.75")
  const [preview, setPreview] = React.useState<string | null>(null)
  return <div style={{ display: "grid", gap: 16, inlineSize: 240 }}>
    <Picker label="Leading" value={value} onValueChange={setValue} onPreview={setPreview} side="right" options={leading} />
    <p style={{ margin: 0, fontSize: 14, lineHeight: preview ?? value }}>Rest on a choice and this paragraph takes its line height before you pick it. Leave the list and it goes back.</p>
  </div>
}
