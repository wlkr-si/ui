import { Sparkline } from "@/registry/wlkr/sparkline"

const visits = [42, 44, 41, 47, 52, 50, 49, 55, 58, 54, 60, 63]

export default function SparklineSizes() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-8)]">
    <Sparkline data={visits} label="Visits, small" width={80} height={24} />
    <Sparkline data={visits} label="Visits, default" />
    <Sparkline data={visits} label="Visits, large" width={240} height={64} />
  </div>
}
