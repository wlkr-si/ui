import { WlkrLoader } from "@/registry/wlkr/wlkr-loader"

export default function WlkrLoaderSizes() {
  return <div className="flex flex-wrap items-center gap-[var(--wlkr-space-8)]">
    {[16, 24, 48, 96].map(size => <WlkrLoader key={size} size={size} label={`Loading at ${size}px`} />)}
  </div>
}
