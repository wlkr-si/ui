import { Sparkles } from "lucide-react"
import { TiltCard } from "@/registry/wlkr/tilt-card"

export function TiltCardDemo() {
  return <TiltCard style={{ inlineSize: 260 }}>
    <div className="grid gap-[var(--wlkr-space-6)]">
      <Sparkles aria-hidden="true" className="size-[var(--wlkr-control-icon-lg)] text-[color:var(--wlkr-content-secondary)]" />
      <div className="grid gap-[var(--wlkr-space-1)]">
        <strong className="text-[length:var(--wlkr-text-md)] font-[number:var(--wlkr-weight-semibold)]">Studio plan</strong>
        <span className="text-[length:var(--wlkr-text-sm)] text-[color:var(--wlkr-content-secondary)]">Unlimited projects and five seats.</span>
      </div>
    </div>
  </TiltCard>
}
