"use client"

import * as React from "react"
import { Picker } from "@/registry/wlkr/picker"

export default function PickerDefault() {
  const [size, setSize] = React.useState("15")
  return <div style={{ inlineSize: 192 }}>
    <Picker label="Size" value={size} onValueChange={setSize} options={[
  { value: "14", label: "14px" },
  { value: "15", label: "15px" },
  { value: "16", label: "16px" },
  { value: "18", label: "18px" },
]} />
  </div>
}
