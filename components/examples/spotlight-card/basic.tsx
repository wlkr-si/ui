import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/registry/wlkr/spotlight-card"

export default function SpotlightCardBasic() {
  return (
    <SpotlightCard style={{ maxInlineSize: "22rem" }}>
      <SpotlightCardTitle>Audit log</SpotlightCardTitle>
      <SpotlightCardDescription>Every change to the workspace, with who made it and when, kept for 90 days.</SpotlightCardDescription>
    </SpotlightCard>
  )
}
