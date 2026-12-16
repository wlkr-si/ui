import * as stylex from "@stylexjs/stylex"
import { GitBranch } from "lucide-react"
import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/registry/wlkr/spotlight-card"

const layout = stylex.create({ card: { width: "100%", maxWidth: "18rem" } })

export function SpotlightCardDemo() {
  return (
    <SpotlightCard xstyle={layout.card}>
      <GitBranch aria-hidden="true" size={18} style={{ color: "var(--wlkr-content-secondary)", marginBlockEnd: "var(--wlkr-space-2)" }} />
      <SpotlightCardTitle>Preview branches</SpotlightCardTitle>
      <SpotlightCardDescription>Each pull request gets its own database and a shareable address.</SpotlightCardDescription>
    </SpotlightCard>
  )
}
