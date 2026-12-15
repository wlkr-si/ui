"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { Shortcut } from "@/registry/wlkr/shortcut"

export default function ShortcutTrigger() {
  const [sent, setSent] = React.useState(0)
  const send = () => setSent(count => count + 1)
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-3)]">
    <Button variant="secondary" onClick={send}>
      Send
      <Shortcut keys="mod+enter" size="sm" onTrigger={send} />
    </Button>
    <output className="text-[length:var(--wlkr-text-xs)] text-[var(--wlkr-content-secondary)] tabular-nums">Sent {sent}</output>
  </div>
}
