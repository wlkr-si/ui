"use client"

import { useState } from "react"
import { Button } from "@/registry/wlkr/button"
import { Popover } from "@/registry/wlkr/popover"

export default function PopoverControlled() {
  const [open, setOpen] = useState(false)
  return <Popover open={open} onOpenChange={setOpen} title="Reset filters?" trigger={<Button variant="secondary">Filters</Button>}>
    <Button size="sm" onClick={() => setOpen(false)}>Reset</Button>
  </Popover>
}
