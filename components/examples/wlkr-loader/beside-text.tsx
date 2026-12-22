import { WlkrLoader } from "@/registry/wlkr/wlkr-loader"

export default function WlkrLoaderBesideText() {
  return <p role="status" className="flex items-center gap-[var(--wlkr-space-2_5)]"><WlkrLoader size={20} decorative />Loading projects</p>
}
