import { Alert } from "@/registry/wlkr/alert"
import { Button } from "@/registry/wlkr/button"

export function AlertDemo() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "20rem" }}>
      <Alert tone="success" title="Domain verified" />
      <Alert tone="warning" title="Seats almost full" action={<Button size="xs" variant="secondary">Add seats</Button>}>
        9 of 10 seats are in use.
      </Alert>
    </div>
  )
}
