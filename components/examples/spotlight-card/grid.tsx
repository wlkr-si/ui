import { GitBranch, KeyRound, Webhook } from "lucide-react"
import { SpotlightCard, SpotlightCardDescription, SpotlightCardTitle } from "@/registry/wlkr/spotlight-card"

const features = [
  { icon: GitBranch, title: "Preview branches", description: "Each pull request gets its own database and a shareable address." },
  { icon: KeyRound, title: "Scoped keys", description: "Issue keys limited to one project, one environment and an expiry date." },
  { icon: Webhook, title: "Webhooks", description: "Deliver deploy and billing events to your own services, with retries." },
]

export default function SpotlightCardGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(13rem, 1fr))", gap: "var(--wlkr-space-4)", inlineSize: "100%" }}>
      {features.map(({ icon: Icon, title, description }) => (
        <SpotlightCard key={title}>
          <Icon aria-hidden="true" size={18} style={{ color: "var(--wlkr-content-secondary)", marginBlockEnd: "var(--wlkr-space-2)" }} />
          <SpotlightCardTitle>{title}</SpotlightCardTitle>
          <SpotlightCardDescription>{description}</SpotlightCardDescription>
        </SpotlightCard>
      ))}
    </div>
  )
}
