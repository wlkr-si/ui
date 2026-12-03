import type * as React from "react"
import { cn } from "@/lib/utils"

export type SkeletonProps = Omit<React.ComponentProps<"span">, "children"> & {
  variant?: "block" | "text" | "circle"
  animate?: boolean
}

const styles = `
.wlkr-skeleton {
  --wlkr-skeleton-cycle: calc(var(--wlkr-duration-slower) * 3);
  display: block; max-inline-size: 100%; min-block-size: var(--wlkr-space-2);
  border-radius: var(--wlkr-radius-md); background: var(--wlkr-fill-secondary);
}
.wlkr-skeleton[data-variant=block] { block-size: var(--wlkr-space-16); }
.wlkr-skeleton[data-variant=text] { block-size: var(--wlkr-control-text-md); border-radius: var(--wlkr-radius-xs); }
.wlkr-skeleton[data-variant=circle] {
  flex: none; inline-size: var(--wlkr-control-h-md); block-size: var(--wlkr-control-h-md); border-radius: var(--wlkr-radius-full);
}
@keyframes wlkr-skeleton-pulse {
  50% { opacity: .55; }
}
@media (prefers-reduced-motion: no-preference) {
  .wlkr-skeleton[data-animate=true] { animation: wlkr-skeleton-pulse var(--wlkr-skeleton-cycle) var(--wlkr-ease-in-out) infinite; }
}
`

export function Skeleton({ variant = "block", animate = true, className, ...props }: SkeletonProps) {
  return <>
    <style href="wlkr-skeleton" precedence="default">{styles}</style>
    <span {...props} className={cn("wlkr-skeleton", className)} data-variant={variant} data-animate={animate} aria-hidden="true" />
  </>
}
