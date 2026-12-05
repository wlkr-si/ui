import { Gauge } from "@/registry/wlkr/gauge"

export default function GaugeTones() {
  return <div className="flex flex-wrap justify-center gap-[var(--wlkr-space-6)]">
    <Gauge size="sm" label="Uptime" value={99} tone="success" hideRange />
    <Gauge size="sm" label="Quota" value={82} tone="warning" hideRange />
    <Gauge size="sm" label="Errors" value={34} tone="danger" hideRange />
    <Gauge size="sm" label="Cache" value={56} hideRange />
  </div>
}
