"use client"

import * as React from "react"
import { Picker } from "@/registry/wlkr/picker"

const options = [
  { label: "Sans", options: [
    { value: "geist", label: "Geist" },
    { value: "inter", label: "Inter", keywords: ["interface"] },
  ] },
  { label: "Serif", options: [
    { value: "newsreader", label: "Newsreader", keywords: ["editorial"] },
    { value: "source-serif", label: "Source Serif 4" },
  ] },
]

export default function PickerSearch() {
  const [font, setFont] = React.useState("geist")
  return <div style={{ inlineSize: 192 }}>
    <Picker label="Body font" options={options} value={font} onValueChange={setFont} search />
  </div>
}
