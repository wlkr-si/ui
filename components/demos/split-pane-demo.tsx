"use client"

import { SplitPane } from "@/registry/wlkr/split-pane"

const channels = ["General", "Design", "Releases", "Support"]

export function SplitPaneDemo() {
  return (
    <div style={{ inlineSize: "100%", maxInlineSize: "20rem", blockSize: "11rem" }}>
      <SplitPane
        framed
        defaultSize={38}
        min={25}
        max={65}
        label="Resize channel list"
        first={
          <div style={{ padding: "var(--wlkr-space-3)", display: "grid", gap: "var(--wlkr-space-2)", fontSize: "var(--wlkr-text-sm)" }}>
            {channels.map((channel, index) => (
              <span key={channel} style={{ color: index === 1 ? "var(--wlkr-content-primary)" : "var(--wlkr-content-secondary)", fontWeight: index === 1 ? "var(--wlkr-weight-medium)" : undefined }}>{channel}</span>
            ))}
          </div>
        }
        second={
          <div style={{ padding: "var(--wlkr-space-3)", display: "grid", gap: "var(--wlkr-space-1)" }}>
            <strong style={{ fontSize: "var(--wlkr-text-sm)", fontWeight: "var(--wlkr-weight-semibold)" }}>Design</strong>
            <span style={{ fontSize: "var(--wlkr-text-sm)", color: "var(--wlkr-content-secondary)" }}>Mara shared the new onboarding flow</span>
          </div>
        }
      />
    </div>
  )
}
