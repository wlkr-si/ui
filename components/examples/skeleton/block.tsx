import { Skeleton } from "@/registry/wlkr/skeleton"

export default function SkeletonBlock() {
  return <section className="w-full" aria-busy="true" aria-label="Report preview">
    <Skeleton />
  </section>
}
