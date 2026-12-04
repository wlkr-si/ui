import type * as React from "react"
import { cn } from "@/lib/utils"

export type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger"
type BadgeContent =
  | { variant?: "status"; children: React.ReactNode }
  | { variant: "count"; children: number }
  | { variant: "dot"; children?: never }

export type BadgeProps = Omit<React.ComponentProps<"span">, "children" | "role"> & BadgeContent & {
  tone?: BadgeTone
}

const countFormat = new Intl.NumberFormat("en")

const styles = `
.wlkr-badge {
  --wlkr-badge-ink: var(--wlkr-content-secondary);
  --wlkr-badge-fill: var(--wlkr-fill-secondary);
  --wlkr-badge-dot: var(--wlkr-content-tertiary);
  box-sizing: border-box; position: relative; display: inline-flex; flex: none; align-items: center; justify-content: center;
  min-block-size: var(--wlkr-space-5); padding-inline: var(--wlkr-space-2);
  border-radius: var(--wlkr-radius-full); background: var(--wlkr-badge-fill); color: var(--wlkr-badge-ink);
  font-family: inherit; font-size: var(--wlkr-text-2xs); font-weight: var(--wlkr-weight-medium);
  line-height: 1; white-space: nowrap; vertical-align: middle;
}
.wlkr-badge[data-tone=brand] { --wlkr-badge-ink: var(--wlkr-brand-ink); --wlkr-badge-fill: var(--wlkr-brand); --wlkr-badge-dot: var(--wlkr-brand); }
.wlkr-badge[data-tone=success] { --wlkr-badge-ink: var(--wlkr-success); --wlkr-badge-fill: color-mix(in srgb, var(--wlkr-success) 12%, transparent); --wlkr-badge-dot: var(--wlkr-success); }
.wlkr-badge[data-tone=warning] { --wlkr-badge-ink: var(--wlkr-warning); --wlkr-badge-fill: color-mix(in srgb, var(--wlkr-warning) 12%, transparent); --wlkr-badge-dot: var(--wlkr-warning); }
.wlkr-badge[data-tone=danger] { --wlkr-badge-ink: var(--wlkr-danger); --wlkr-badge-fill: var(--wlkr-danger-subtle); --wlkr-badge-dot: var(--wlkr-danger); }
.wlkr-badge[data-variant=count] { min-inline-size: var(--wlkr-space-5); padding-inline: var(--wlkr-space-1); font-variant-numeric: tabular-nums; }
.wlkr-badge-sr { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.wlkr-badge[data-variant=dot] {
  min-block-size: 0; block-size: var(--wlkr-space-2); inline-size: var(--wlkr-space-2); padding: 0;
  background: var(--wlkr-badge-dot);
}
`

export function Badge({ variant = "status", tone = "neutral", className, children, ...props }: BadgeProps) {
  const dot = variant === "dot"
  const named = Boolean(props["aria-label"] || props["aria-labelledby"])
  const count = variant === "count" && typeof children === "number" ? children : undefined
  const formatted = count === undefined ? undefined : countFormat.format(count)
  return <>
    <style href="wlkr-badge" precedence="default">{styles}</style>
    <span
      {...props}
      className={cn("wlkr-badge", className)}
      data-variant={variant}
      data-tone={tone}
      role={dot && named ? "img" : undefined}
      aria-hidden={dot && !named ? true : props["aria-hidden"]}
    >{count !== undefined && count > 999 ? <>
      <span dir="ltr" aria-hidden="true">999+</span>
      <span className="wlkr-badge-sr">{formatted}</span>
    </> : formatted ?? children}</span>
  </>
}
