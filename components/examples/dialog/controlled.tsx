"use client"

import { useState } from "react"
import { Button } from "@/registry/wlkr/button"
import { Dialog, DialogClose } from "@/registry/wlkr/dialog"

export default function DialogControlled() {
  const [open, setOpen] = useState(false)
  return <>
    <Button variant="outline" onClick={() => setOpen(true)}>End session</Button>
    <Dialog
      open={open}
      onOpenChange={setOpen}
      title="End session?"
      footer={<>
        <DialogClose asChild><Button variant="outline">Stay</Button></DialogClose>
        <Button onClick={() => setOpen(false)}>End session</Button>
      </>}
    />
  </>
}
