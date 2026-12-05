import { Alert } from "@/registry/wlkr/alert"

export default function AlertTitleOnly() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "24rem" }}>
      <Alert tone="success" title="Changes saved" />
      <Alert tone="danger" title="Could not reach the server" />
    </div>
  )
}
