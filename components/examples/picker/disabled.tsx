"use client"

import * as React from "react"
import { Picker } from "@/registry/wlkr/picker"

export default function PickerDisabled() {
  const [flow, setFlow] = React.useState("regular")
  return <div style={{ display: "grid", gap: 4, inlineSize: 192 }}>
    <Picker label="Flow" value={flow} onValueChange={setFlow} options={[
      { value: "compact", label: "Compact" }, { value: "regular", label: "Regular" }, { value: "airy", label: "Airy", disabled: true },
    ]} />
    <Picker label="Size" value="15" onValueChange={() => {}} disabled options={[{ value: "15", label: "15px" }]} />
  </div>
}
