"use client"

import * as React from "react"
import { Type } from "lucide-react"
import { Button } from "@/registry/wlkr/button"
import { Picker } from "@/registry/wlkr/picker"
import PickerSearch from "@/components/examples/picker/search"
import PickerTrigger from "@/components/examples/picker/trigger"

const options = [
  { value: "14", label: "14px" },
  { value: "15", label: "15px" },
  { value: "16", label: "16px" },
]

export default function PickerBoard() {
  const [value, setValue] = React.useState("15")
  return <>
    <div className="sys-board-row">
      <code>default</code>
      <div>
        <span style={{ display: "block", inlineSize: 192 }}><Picker label="Size" value={value} onValueChange={setValue} options={options} /></span>
        <span style={{ display: "block", inlineSize: 192 }}><Picker label="Body" value={value} onValueChange={setValue} options={options} adornment={<Type />} /></span>
        <Button size="lg" variant="secondary">Shuffle</Button>
      </div>
    </div>
    <div className="sys-board-row">
      <code>search</code>
      <div><PickerSearch /><PickerTrigger /></div>
    </div>
    <div className="sys-board-row">
      <code>states</code>
      <div>
        <span style={{ display: "block", inlineSize: 192 }}><Picker label="Size" value="15" onValueChange={() => {}} options={options} disabled /></span>
        <span style={{ display: "block", inlineSize: 144 }}><Picker label="A long setting name" value="15" onValueChange={() => {}} options={[{ value: "15", label: "A value too long to fit" }]} /></span>
      </div>
    </div>
  </>
}
