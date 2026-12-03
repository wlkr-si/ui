import { Skeleton } from "@/registry/wlkr/skeleton"

export function SkeletonDemo() {
  return <section className="grid w-full gap-[var(--wlkr-space-3)]" aria-label="Project preview" aria-busy="true">
    <div className="flex items-center gap-[var(--wlkr-space-2)]">
      <Skeleton variant="circle" />
      <Skeleton variant="text" className="w-1/3" />
    </div>
    <Skeleton />
  </section>
}
