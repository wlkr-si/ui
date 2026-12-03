import type * as React from "react"
import { cn } from "@/lib/utils"

export type PageLayoutProps = React.ComponentProps<"div">
export type PageHeaderProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  /** The page's one h1. */
  title: React.ReactNode
  /** Controls that act on the whole page. */
  actions?: React.ReactNode
}
export type PageColumnsProps = React.ComponentProps<"div">

const styles = `
.wlkr-page-layout {
  box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--wlkr-layout-gutter);
  width: 100%; min-width: 0; container: wlkr-page-layout / inline-size;
  color: var(--wlkr-content-primary); font-family: inherit; text-align: start;
}
/* A flush frame gives its content no padding, so the page brings the frame's own. */
.wlkr-app-shell[data-flush] .wlkr-page-layout { padding: var(--wlkr-layout-gutter); }

.wlkr-page-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--wlkr-space-2) var(--wlkr-space-3); min-height: var(--wlkr-control-h-md); }
.wlkr-page-title { min-width: 0; margin: 0; font-size: var(--wlkr-text-2xl); font-weight: var(--wlkr-weight-semibold); line-height: 1.25; overflow-wrap: anywhere; }
.wlkr-page-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--wlkr-space-2); min-width: 0; max-width: 100%; }

.wlkr-page-columns { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--wlkr-layout-gutter); min-width: 0; }
.wlkr-page-columns > * { min-width: 0; }

/* Metric grids follow the width of the page, not of the window. */
.wlkr-page-layout .wlkr-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--wlkr-layout-gutter); }

@container wlkr-page-layout (max-width: 320px) {
  .wlkr-page-layout .wlkr-stats { grid-template-columns: minmax(0, 1fr); }
}
@container wlkr-page-layout (min-width: 640px) {
  .wlkr-page-columns { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
}
@container wlkr-page-layout (min-width: 720px) {
  .wlkr-page-layout .wlkr-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@container wlkr-app-shell (max-width: 640px) {
  .wlkr-app-shell[data-flush] .wlkr-page-layout { padding: var(--wlkr-layout-gutter-sm); }
  .wlkr-page-layout, .wlkr-page-columns, .wlkr-page-layout .wlkr-stats { gap: var(--wlkr-layout-gutter-sm); }
}
`

/** The body of one page: its blocks stacked with the layout gutter, reflowing by the width it is given. */
export function PageLayout({ className, children, ...props }: PageLayoutProps) {
  return <>
    <style href="wlkr-page-layout" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-page-layout", className)}>{children}</div>
  </>
}

/** The page heading and the controls that act on the whole page. Use it inside a PageLayout. */
export function PageHeader({ title, actions, className, ...props }: PageHeaderProps) {
  return <div {...props} className={cn("wlkr-page-header", className)}>
    <h1 className="wlkr-page-title">{title}</h1>
    {actions != null && <div className="wlkr-page-actions">{actions}</div>}
  </div>
}

/** A wide block beside a narrow one, stacked when the page is too narrow for both. Use it inside a PageLayout. */
export function PageColumns({ className, ...props }: PageColumnsProps) {
  return <div {...props} className={cn("wlkr-page-columns", className)} />
}
