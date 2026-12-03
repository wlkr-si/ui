import type * as React from "react"
import { cn } from "@/lib/utils"

export type TableProps = React.ComponentProps<"table"> & { scrollLabel?: string }
export type TableHeadProps = React.ComponentProps<"th"> & { numeric?: boolean }
export type TableCellProps = React.ComponentProps<"td"> & { numeric?: boolean }
export type TableEmptyProps = Omit<React.ComponentProps<"td">, "colSpan"> & {
  /** The number of columns the row spans. Match the header. */
  colSpan: number
}

const styles = `
.wlkr-table-scroll { box-sizing: border-box; max-inline-size: 100%; min-inline-size: 0; overflow-x: auto; }
.wlkr-table-scroll:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-table {
  --wlkr-table-cell-min: calc(var(--wlkr-control-h-md) * 4);
  inline-size: 100%; border-collapse: collapse; color: var(--wlkr-content-primary);
  font-family: inherit; font-size: var(--wlkr-control-text-md); line-height: 1.4;
}
.wlkr-table :is(th, td) {
  box-sizing: border-box; block-size: var(--wlkr-control-h-md);
  padding: var(--wlkr-space-1) var(--wlkr-control-px-md);
  text-align: start; vertical-align: middle;
}
.wlkr-table thead { border-block-end: var(--wlkr-control-border) solid var(--wlkr-border-subtle); }
.wlkr-table tbody tr + tr, .wlkr-table tfoot {
  border-block-start: var(--wlkr-control-border) solid var(--wlkr-border-subtle);
}
.wlkr-table th { font-weight: var(--wlkr-weight-medium); }
.wlkr-table thead th { color: var(--wlkr-content-secondary); }
.wlkr-table tfoot { background: var(--wlkr-fill-subtle); }
/* Words get a floor so a numeric column cannot squeeze them; the table scrolls sideways past it instead. */
.wlkr-table :is(th, td):not([data-numeric]) { min-inline-size: var(--wlkr-table-cell-min); }
.wlkr-table [data-numeric] { text-align: end; white-space: nowrap; font-variant-numeric: tabular-nums; }
.wlkr-table .wlkr-table-empty {
  block-size: auto; padding: var(--wlkr-space-6) var(--wlkr-control-px-md);
  color: var(--wlkr-content-secondary); text-align: center;
}
.wlkr-table caption {
  padding: var(--wlkr-space-2) var(--wlkr-control-px-md); color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-xs); text-align: start; caption-side: bottom;
}
`

export function Table({ className, scrollLabel, ...props }: TableProps) {
  return <>
    <style href="wlkr-table" precedence="default">{styles}</style>
    <div className="wlkr-table-scroll" tabIndex={scrollLabel ? 0 : undefined} role={scrollLabel ? "region" : undefined} aria-label={scrollLabel}>
      <table {...props} className={cn("wlkr-table", className)} />
    </div>
  </>
}

export function TableHeader(props: React.ComponentProps<"thead">) { return <thead {...props} /> }
export function TableBody(props: React.ComponentProps<"tbody">) { return <tbody {...props} /> }
export function TableFooter(props: React.ComponentProps<"tfoot">) { return <tfoot {...props} /> }
export function TableRow(props: React.ComponentProps<"tr">) { return <tr {...props} /> }
export function TableCaption(props: React.ComponentProps<"caption">) { return <caption {...props} /> }
export function TableHead({ numeric, scope = "col", ...props }: TableHeadProps) { return <th {...props} scope={scope} data-numeric={numeric || undefined} /> }
export function TableCell({ numeric, ...props }: TableCellProps) { return <td {...props} data-numeric={numeric || undefined} /> }
/** A full-width row for an empty table. Put it in a TableBody in place of the rows. */
export function TableEmpty({ colSpan, className, ...props }: TableEmptyProps) {
  return <tr><td {...props} colSpan={colSpan} className={cn("wlkr-table-empty", className)} /></tr>
}
