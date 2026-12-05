import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/registry/wlkr/spotlight-card"

export default function SpotlightCardTones() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))", gap: "var(--wlkr-space-4)", inlineSize: "100%", maxInlineSize: "40rem" }}>
      <SpotlightCard tone="brand">
        <SpotlightCardTitle>Scheduled exports</SpotlightCardTitle>
        <SpotlightCardDescription>Send the weekly revenue report to finance every Monday at nine.</SpotlightCardDescription>
      </SpotlightCard>
      <SpotlightCard tone="neutral">
        <SpotlightCardTitle>Manual exports</SpotlightCardTitle>
        <SpotlightCardDescription>Download any view as a spreadsheet whenever a one-off copy is needed.</SpotlightCardDescription>
      </SpotlightCard>
    </div>
  )
}
