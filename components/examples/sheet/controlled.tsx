"use client"

import { useState } from "react"
import { Button } from "@/registry/wlkr/button"
import { Sheet } from "@/registry/wlkr/sheet"

export default function SheetControlled() {
  const [open, setOpen] = useState(false)
  return <>
    <Button variant="secondary" onClick={() => setOpen(true)}>Show queue</Button>
    <Sheet side="bottom" hideTitle title="Queue" open={open} onOpenChange={setOpen}>Three exports are waiting.</Sheet>
  </>
}
