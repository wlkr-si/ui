import * as stylex from "@stylexjs/stylex"
import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/registry/wlkr/spotlight-card"

const layout = stylex.create({ card: { maxWidth: "22rem" } })

export default function SpotlightCardBasic() {
  return (
    <SpotlightCard xstyle={layout.card}>
      <SpotlightCardTitle>Audit log</SpotlightCardTitle>
      <SpotlightCardDescription>Every change to the workspace, with who made it and when, kept for 90 days.</SpotlightCardDescription>
    </SpotlightCard>
  )
}
