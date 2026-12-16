"use client"

import * as React from "react"
import { Picker } from "@/registry/wlkr/picker"

const fonts = [
  { label: "Sans", options: [{ value: "geist", label: "Geist" }, { value: "inter", label: "Inter" }] },
  { label: "Serif", options: [{ value: "newsreader", label: "Newsreader" }] },
  { label: "Mono", options: [{ value: "system", label: "System mono" }] },
]

export default function PickerGroups() {
  const [font, setFont] = React.useState("geist")
  return <div style={{ inlineSize: 192 }}>
    <Picker label="Body" value={font} onValueChange={setFont} options={fonts} />
  </div>
}
