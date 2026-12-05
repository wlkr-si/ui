import { SplitPane } from "@/registry/wlkr/split-pane"

const files = ["invoice-0412.pdf", "invoice-0413.pdf", "contract-acme.pdf", "receipt-hosting.pdf", "statement-march.pdf"]

export default function SplitPaneHorizontal() {
  return (
    <div style={{ inlineSize: "100%", blockSize: "18rem" }}>
      <SplitPane
        framed
        defaultSize={36}
        label="Resize file list"
        first={
          <ul style={{ margin: 0, padding: "var(--wlkr-space-4)", listStyle: "none", display: "grid", gap: "var(--wlkr-space-2)", fontSize: "var(--wlkr-text-sm)" }}>
            {files.map((name, index) => (
              <li key={name} style={{ color: index === 0 ? "var(--wlkr-content-primary)" : "var(--wlkr-content-secondary)", fontWeight: index === 0 ? "var(--wlkr-weight-medium)" : undefined, overflowWrap: "anywhere" }}>{name}</li>
            ))}
          </ul>
        }
        second={
          <div style={{ padding: "var(--wlkr-space-4)", display: "grid", gap: "var(--wlkr-space-2)" }}>
            <strong style={{ fontSize: "var(--wlkr-text-md)", fontWeight: "var(--wlkr-weight-semibold)" }}>invoice-0412.pdf</strong>
            <span style={{ fontSize: "var(--wlkr-text-sm)", color: "var(--wlkr-content-secondary)" }}>Acme Freight, due 30 April</span>
            <span style={{ fontFamily: "var(--wlkr-font-mono)", fontSize: "var(--wlkr-text-lg)", fontVariantNumeric: "tabular-nums" }}>$4,280.00</span>
          </div>
        }
      />
    </div>
  )
}
