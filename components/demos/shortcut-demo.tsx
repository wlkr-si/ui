"use client"

import * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { Shortcut } from "@/registry/wlkr/shortcut"

export function ShortcutDemo() {
  const [sent, setSent] = React.useState(0)
  const send = () => setSent(count => count + 1)
  return <div className="flex flex-col items-center gap-[var(--wlkr-space-4)]">
    <Button variant="secondary" onClick={send}>
      Send
      <Shortcut keys="mod+enter" size="sm" onTrigger={send} />
    </Button>
    <p className="min-h-[var(--wlkr-space-5)] text-[length:var(--wlkr-text-xs)] text-[var(--wlkr-content-secondary)] tabular-nums">{sent > 0 ? `Sent ${sent} ${sent === 1 ? "time" : "times"}` : ""}</p>
    <div className="flex flex-wrap items-center gap-[var(--wlkr-space-4)]">
      <Shortcut keys="shift+?" />
      <Shortcut keys="ctrl+shift+p" />
      <Shortcut keys="escape" />
    </div>
  </div>
}
