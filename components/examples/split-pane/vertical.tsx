import { SplitPane } from "@/registry/wlkr/split-pane"

const log = ["09:41:02  build started", "09:41:18  compiled 212 modules", "09:41:21  deployed to preview"]

export default function SplitPaneVertical() {
  return (
    <div style={{ inlineSize: "100%", blockSize: "20rem" }}>
      <SplitPane
        framed
        direction="vertical"
        defaultSize={62}
        min={30}
        max={85}
        label="Resize console"
        first={
          <div style={{ padding: "var(--wlkr-space-4)", display: "grid", gap: "var(--wlkr-space-2)" }}>
            <strong style={{ fontSize: "var(--wlkr-text-md)", fontWeight: "var(--wlkr-weight-semibold)" }}>Deploy settings</strong>
            <span style={{ fontSize: "var(--wlkr-text-sm)", color: "var(--wlkr-content-secondary)" }}>Production builds from the main branch and promotes after checks pass.</span>
          </div>
        }
        second={
          <pre style={{ margin: 0, padding: "var(--wlkr-space-4)", fontFamily: "var(--wlkr-font-mono)", fontSize: "var(--wlkr-text-xs)", lineHeight: 1.7, color: "var(--wlkr-content-secondary)", background: "var(--wlkr-surface-sunken)", minBlockSize: "100%", boxSizing: "border-box" }}>{log.join("\n")}</pre>
        }
      />
    </div>
  )
}
