import { Gauge } from "@/registry/wlkr/gauge"

export default function GaugeSizes() {
  return <div className="flex flex-wrap items-end justify-center gap-[var(--wlkr-space-6)]">
    <Gauge size="sm" label="Small" value={42} />
    <Gauge label="Default" value={42} />
    <Gauge size="lg" label="Large" value={42} />
  </div>
}
