"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { Picker } from "@/registry/wlkr/picker"

const options = [
  { value: "text", label: "Text" },
  { value: "image", label: "Image" },
  { value: "table", label: "Table" },
]

export default function PickerTrigger() {
  const [block, setBlock] = React.useState("")
  return <div>
    <Picker label="Block type" options={options} value={block} onValueChange={setBlock}
      trigger={<Button variant="secondary">Add block</Button>} search />
    {block && <p role="status">Selected {options.find(option => option.value === block)?.label}</p>}
  </div>
}
