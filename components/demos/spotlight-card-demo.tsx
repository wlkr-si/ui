import { GitBranch } from "lucide-react"
import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/registry/wlkr/spotlight-card"

export function SpotlightCardDemo() {
  return (
    <SpotlightCard style={{ inlineSize: "100%", maxInlineSize: "18rem" }}>
      <GitBranch aria-hidden="true" size={18} style={{ color: "var(--wlkr-content-secondary)", marginBlockEnd: "var(--wlkr-space-2)" }} />
      <SpotlightCardTitle>Preview branches</SpotlightCardTitle>
      <SpotlightCardDescription>Each pull request gets its own database and a shareable address.</SpotlightCardDescription>
    </SpotlightCard>
  )
}
