"use client"

import * as React from "react"
import { SplitPane } from "@/registry/wlkr/split-pane"

const views = ["Inbox", "Assigned to me", "Mentions", "Archive"]

export default function SplitPaneLimits() {
  const [size, setSize] = React.useState(28)

  return (
    <div style={{ inlineSize: "100%", blockSize: "16rem" }}>
      <SplitPane
        framed
        defaultSize={28}
        min={22}
        max={45}
        label="Resize sidebar"
        onSizeChange={setSize}
        first={
          <nav aria-label="Views" style={{ padding: "var(--wlkr-space-4)", display: "grid", gap: "var(--wlkr-space-2)", fontSize: "var(--wlkr-text-sm)", color: "var(--wlkr-content-secondary)" }}>
            {views.map((view) => <span key={view}>{view}</span>)}
          </nav>
        }
        second={
          <div style={{ padding: "var(--wlkr-space-4)", display: "grid", gap: "var(--wlkr-space-1)" }}>
            <span style={{ fontSize: "var(--wlkr-text-xs)", color: "var(--wlkr-content-tertiary)" }}>Sidebar width</span>
            <span style={{ fontFamily: "var(--wlkr-font-mono)", fontSize: "var(--wlkr-text-2xl)", fontVariantNumeric: "tabular-nums" }}>{Math.round(size)}%</span>
          </div>
        }
      />
    </div>
  )
}
