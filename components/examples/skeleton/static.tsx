import { Skeleton } from "@/registry/wlkr/skeleton"

export default function SkeletonStatic() {
  return <section className="w-full" aria-busy="true" aria-label="Project summary">
    <Skeleton variant="text" animate={false} className="w-1/2" />
  </section>
}
