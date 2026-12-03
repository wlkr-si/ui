import { Skeleton } from "@/registry/wlkr/skeleton"

export default function SkeletonCircle() {
  return <section className="flex w-full items-center gap-[var(--wlkr-space-2)]" aria-busy="true" aria-label="Project owner">
    <Skeleton variant="circle" />
    <Skeleton variant="text" className="flex-1" />
  </section>
}
