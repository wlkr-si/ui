import type * as React from "react"
import { cn } from "@/lib/utils"

export type SeparatorProps = Omit<React.ComponentProps<"div">, "children" | "role"> & {
  orientation?: "horizontal" | "vertical"
  decorative?: boolean
}

const styles = `
.wlkr-separator {
  box-sizing: border-box; flex: none; inline-size: 100%; block-size: var(--wlkr-control-border);
  background: var(--wlkr-border-subtle);
}
.wlkr-separator[data-orientation=vertical] {
  align-self: stretch; inline-size: var(--wlkr-control-border); block-size: auto;
  min-block-size: var(--wlkr-control-h-xs);
}
`

export function Separator({ orientation = "horizontal", decorative = true, className, ...props }: SeparatorProps) {
  return <>
    <style href="wlkr-separator" precedence="default">{styles}</style>
    <div
      {...props}
      className={cn("wlkr-separator", className)}
      data-orientation={orientation}
      role={decorative ? undefined : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      aria-hidden={decorative || props["aria-hidden"]}
    />
  </>
}
