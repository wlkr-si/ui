import { TiltCard } from "@/registry/wlkr/tilt-card"

export default function TiltCardStrong() {
  return <TiltCard max={16} style={{ inlineSize: 260 }}>
    <div className="grid gap-[var(--wlkr-space-1)]">
      <strong className="text-[length:var(--wlkr-text-md)] font-[number:var(--wlkr-weight-semibold)]">Early access</strong>
      <span className="text-[length:var(--wlkr-text-sm)] text-[color:var(--wlkr-content-secondary)]">Invite code WLKR-2027</span>
    </div>
  </TiltCard>
}
