"use client"

import { useState } from "react"
import { Alert } from "@/registry/wlkr/alert"
import { Button } from "@/registry/wlkr/button"

export default function AlertDismissible() {
  const [open, setOpen] = useState(true)

  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "30rem" }}>
      {open ? (
        <Alert tone="info" title="Saved views are here" onDismiss={() => setOpen(false)} dismissLabel="Dismiss announcement">
          Pin a set of filters to the sidebar and share it with your team.
        </Alert>
      ) : (
        <div>
          <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>Show the alert again</Button>
        </div>
      )}
    </div>
  )
}
