import * as stylex from "@stylexjs/stylex"
import { TiltCard } from "@/registry/wlkr/tilt-card"

const layout = stylex.create({ card: { width: 260 } })

export default function TiltCardDefault() {
  return <TiltCard xstyle={layout.card}>
    <div className="grid gap-[var(--wlkr-space-1)]">
      <strong className="text-[length:var(--wlkr-text-md)] font-[number:var(--wlkr-weight-semibold)]">Studio plan</strong>
      <span className="text-[length:var(--wlkr-text-sm)] text-[color:var(--wlkr-content-secondary)]">Unlimited projects and five seats.</span>
    </div>
  </TiltCard>
}
