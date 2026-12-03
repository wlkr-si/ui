import { Skeleton } from "@/registry/wlkr/skeleton"

export default function SkeletonText() {
  return <section className="grid w-full gap-[var(--wlkr-space-2)]" aria-busy="true" aria-label="Project summary">
    <Skeleton variant="text" />
    <Skeleton variant="text" className="w-2/3" />
  </section>
}
