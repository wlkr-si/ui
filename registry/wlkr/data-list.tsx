import type * as React from "react"
import { cn } from "@/lib/utils"

export type DataListProps = React.ComponentProps<"dl"> & {
  orientation?: "horizontal" | "vertical"
  size?: "sm" | "default"
  dividers?: boolean
}
export type DataListItemProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  children: React.ReactNode
  /** Sets the value in mono, for ids, hashes and code. */
  mono?: boolean
  /** Keeps the page font and lines the figures up, for amounts, counts and dates. */
  tabular?: boolean
}

const styles = `
.wlkr-data-list {
  --wlkr-data-list-label-w: 9rem;
  --wlkr-data-list-text: var(--wlkr-text-md);
  --wlkr-data-list-gap: var(--wlkr-space-3);
  box-sizing: border-box;
  display: grid;
  gap: var(--wlkr-data-list-gap);
  inline-size: 100%;
  min-inline-size: 0;
  margin: 0;
  font-family: inherit;
  font-size: var(--wlkr-data-list-text);
  line-height: 1.4;
}
.wlkr-data-list[data-size=sm] { --wlkr-data-list-text: var(--wlkr-text-sm); --wlkr-data-list-gap: var(--wlkr-space-2); --wlkr-data-list-label-w: 7.5rem; }
.wlkr-data-list-item { display: grid; grid-template-columns: var(--wlkr-data-list-label-w) minmax(0, 1fr); align-items: baseline; gap: var(--wlkr-space-0_5) var(--wlkr-space-4); min-inline-size: 0; }
.wlkr-data-list[data-orientation=vertical] .wlkr-data-list-item { grid-template-columns: minmax(0, 1fr); }
.wlkr-data-list[data-dividers] .wlkr-data-list-item + .wlkr-data-list-item { padding-block-start: var(--wlkr-data-list-gap); border-block-start: var(--wlkr-control-border) solid var(--wlkr-border-subtle); }
.wlkr-data-list-label { color: var(--wlkr-content-secondary); overflow-wrap: anywhere; }
.wlkr-data-list[data-orientation=vertical] .wlkr-data-list-label { font-size: var(--wlkr-text-xs); }
.wlkr-data-list-value { margin: 0; min-inline-size: 0; color: var(--wlkr-content-primary); overflow-wrap: anywhere; }
.wlkr-data-list-value[data-tabular] { font-variant-numeric: tabular-nums; }
.wlkr-data-list-value[data-mono] { font-family: var(--wlkr-font-mono); font-size: var(--wlkr-text-sm); font-variant-numeric: tabular-nums; }
`

export function DataList({ orientation = "horizontal", size = "default", dividers, className, ...props }: DataListProps) {
  return <>
    <style href="wlkr-data-list" precedence="default">{styles}</style>
    <dl {...props} className={cn("wlkr-data-list", className)} data-orientation={orientation} data-size={size} data-dividers={dividers || undefined} />
  </>
}

export function DataListItem({ label, mono, tabular, children, className, ...props }: DataListItemProps) {
  return <div {...props} className={cn("wlkr-data-list-item", className)}>
    <dt className="wlkr-data-list-label">{label}</dt>
    <dd className="wlkr-data-list-value" data-mono={mono || undefined} data-tabular={tabular || undefined}>{children}</dd>
  </div>
}
