import { Alert } from "@/registry/wlkr/alert"
import { Button } from "@/registry/wlkr/button"

export default function AlertAction() {
  return (
    <div style={{ display: "grid", gap: "var(--wlkr-space-3)", inlineSize: "100%", maxInlineSize: "30rem" }}>
      <Alert
        tone="warning"
        title="Your trial ends in 3 days"
        action={<>
          <Button size="sm">Choose a plan</Button>
          <Button size="sm" variant="ghost">Compare plans</Button>
        </>}
      >
        Projects stay readable after the trial, and editing pauses until a plan is chosen.
      </Alert>
      <Alert tone="danger" title="Deploy failed" action={<Button size="sm" variant="secondary">View build log</Button>}>
        The build for main stopped at the type check step.
      </Alert>
    </div>
  )
}
