import { TiltCard } from "@/registry/wlkr/tilt-card"

export default function TiltCardNoGlare() {
  return <TiltCard glare={false} style={{ inlineSize: 260 }}>
    <div className="grid gap-[var(--wlkr-space-1)]">
      <strong className="text-[length:var(--wlkr-text-md)] font-[number:var(--wlkr-weight-semibold)]">Field notes</strong>
      <span className="text-[length:var(--wlkr-text-sm)] text-[color:var(--wlkr-content-secondary)]">Twelve essays on quiet software.</span>
    </div>
  </TiltCard>
}
