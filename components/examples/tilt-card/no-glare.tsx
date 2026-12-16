import * as stylex from "@stylexjs/stylex"
import { TiltCard } from "@/registry/wlkr/tilt-card"

const layout = stylex.create({ card: { width: 260 } })

export default function TiltCardNoGlare() {
  return <TiltCard glare={false} xstyle={layout.card}>
    <div className="grid gap-[var(--wlkr-space-1)]">
      <strong className="text-[length:var(--wlkr-text-lg)] font-[number:var(--wlkr-weight-semibold)]">Field notes</strong>
      <span className="text-[length:var(--wlkr-text-md)] text-[color:var(--wlkr-content-secondary)]">Twelve essays on quiet software.</span>
    </div>
  </TiltCard>
}
