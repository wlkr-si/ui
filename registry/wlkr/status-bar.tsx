import type * as React from "react"
import { cn } from "@/lib/utils"

export type StatusBarProps = Omit<React.ComponentProps<"footer">, "children"> & {
  /** The near side, usually a StatusDot with a few words. */
  status?: React.ReactNode
  /** StatusBarLink items on the far side. */
  children?: React.ReactNode
  /** Quiet text after the links, such as a version. */
  meta?: React.ReactNode
  /** Names the link navigation. */
  label?: string
}

export type StatusBarLinkProps = React.ComponentProps<"a">

const styles = `
.wlkr-status-bar {
  box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; column-gap: var(--wlkr-space-4);
  width: 100%; min-width: 0; min-height: var(--wlkr-layout-statusbar-h);
  padding: 0 var(--wlkr-space-3) env(safe-area-inset-bottom);
  border-top: var(--wlkr-control-border) solid var(--wlkr-border-default);
  background: var(--wlkr-surface-page); color: var(--wlkr-content-secondary);
  font-family: inherit; font-size: var(--wlkr-text-xs); line-height: 1.4; text-align: start;
}
.wlkr-status-bar-status { display: flex; align-items: center; gap: var(--wlkr-space-2); min-width: 0; min-height: var(--wlkr-control-h-xs); }
.wlkr-status-bar-end { display: flex; flex-wrap: wrap; align-items: center; column-gap: var(--wlkr-space-3); min-width: 0; }
/* The links' own padding hangs outside, so their text lines up with the bar's edges on one line or two. */
.wlkr-status-bar-links { display: flex; flex-wrap: wrap; align-items: center; gap: var(--wlkr-space-1); margin-inline: calc(-1 * var(--wlkr-control-px-xs)); }
.wlkr-status-bar-meta { color: var(--wlkr-content-secondary); font-variant-numeric: tabular-nums; white-space: nowrap; }
.wlkr-status-bar-link {
  box-sizing: border-box; display: inline-flex; align-items: center; gap: var(--wlkr-control-gap-xs);
  height: var(--wlkr-control-h-xs); padding: 0 var(--wlkr-control-px-xs);
  border: 0; border-radius: var(--wlkr-radius-sm); background: transparent; color: var(--wlkr-content-secondary);
  font-family: inherit; font-size: var(--wlkr-control-text-xs); font-weight: var(--wlkr-weight-medium); line-height: 1;
  white-space: nowrap; text-decoration: none; cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-status-bar-link svg { flex: none; width: var(--wlkr-control-icon-xs); height: var(--wlkr-control-icon-xs); }
.wlkr-status-bar-link[aria-expanded=true] { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
.wlkr-status-bar-link:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-status-bar-link:not([aria-expanded=true]):hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-status-bar-link { transition: none; }
}
`

/** A footer link. Without \`href\` it is a button, so it can open a Popover or Sheet. */
export function StatusBarLink({ className, href, ...props }: StatusBarLinkProps) {
  const classes = cn("wlkr-status-bar-link", className)
  if (href !== undefined) return <a {...props} href={href} className={classes} />
  return <button {...props as unknown as React.ComponentProps<"button">} type="button" className={classes} />
}

/** The footer strip: a status on one side, links on the other. It wraps onto two lines when they do not fit. */
export function StatusBar({ status, children, meta, label = "Footer", className, ...props }: StatusBarProps) {
  return <>
    <style href="wlkr-status-bar" precedence="default">{styles}</style>
    <footer {...props} className={cn("wlkr-status-bar", className)}>
      <div className="wlkr-status-bar-status">{status}</div>
      {(children || meta) && <div className="wlkr-status-bar-end">
        {children && <nav aria-label={label} className="wlkr-status-bar-links">{children}</nav>}
        {meta && <span className="wlkr-status-bar-meta">{meta}</span>}
      </div>}
    </footer>
  </>
}
