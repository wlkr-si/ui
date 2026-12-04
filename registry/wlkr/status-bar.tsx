"use client"

import * as React from "react"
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
  --wlkr-status-bar-end-max: 70%;
  --wlkr-status-bar-fade: var(--wlkr-space-4);
  box-sizing: border-box; display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; column-gap: var(--wlkr-space-4);
  width: 100%; min-width: 0; min-height: var(--wlkr-layout-statusbar-h);
  padding: 0 var(--wlkr-space-3) env(safe-area-inset-bottom);
  border-top: var(--wlkr-control-border) solid var(--wlkr-border-default);
  background: var(--wlkr-surface-page); color: var(--wlkr-content-secondary);
  font-family: inherit; font-size: var(--wlkr-text-xs); line-height: 1.4; text-align: start;
}
.wlkr-status-bar-status { display: flex; flex: 0 1 auto; align-items: center; gap: var(--wlkr-space-2); min-width: 0; min-height: var(--wlkr-control-h-xs); }
.wlkr-status-bar-status-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wlkr-status-bar-status-text .wlkr-status-dot-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* The end keeps at most its share of the bar, so the status keeps room to truncate and the links get a strip. */
.wlkr-status-bar-end { display: flex; flex: 0 0 auto; align-items: center; column-gap: var(--wlkr-space-3); min-width: 0; max-width: var(--wlkr-status-bar-end-max); }
/* The links' own padding hangs outside, so their text lines up with the bar's edges. The strip scrolls sideways and fades whichever edge has links clipped beyond it. */
.wlkr-status-bar-links {
  --wlkr-status-bar-fade-left: 0px; --wlkr-status-bar-fade-right: 0px;
  box-sizing: border-box; display: flex; flex: 0 1 auto; align-items: center; gap: var(--wlkr-space-1); min-width: 0;
  margin-inline: calc(-1 * var(--wlkr-control-px-xs)); overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none;
  mask-image: linear-gradient(to right, transparent, black var(--wlkr-status-bar-fade-left), black calc(100% - var(--wlkr-status-bar-fade-right)), transparent);
}
.wlkr-status-bar-links::-webkit-scrollbar { display: none; }
.wlkr-status-bar-links[data-clip-left] { --wlkr-status-bar-fade-left: var(--wlkr-status-bar-fade); }
.wlkr-status-bar-links[data-clip-right] { --wlkr-status-bar-fade-right: var(--wlkr-status-bar-fade); }
/* The meta gives up at most half the end, so a long version never leaves the links a sliver. */
.wlkr-status-bar-meta { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; color: var(--wlkr-content-secondary); font-variant-numeric: tabular-nums; text-overflow: ellipsis; white-space: nowrap; }
.wlkr-status-bar-link {
  box-sizing: border-box; display: inline-flex; flex: none; align-items: center; gap: var(--wlkr-control-gap-xs);
  height: var(--wlkr-control-h-xs); padding: 0 var(--wlkr-control-px-xs);
  border: 0; border-radius: var(--wlkr-radius-sm); background: transparent; color: var(--wlkr-content-secondary);
  font-family: inherit; font-size: var(--wlkr-control-text-xs); font-weight: var(--wlkr-weight-medium); line-height: 1;
  white-space: nowrap; text-decoration: none; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
/* A link is never wider than the strip; a long label ends in an ellipsis and shows in full on hover. */
.wlkr-status-bar-link { max-inline-size: 100%; }
.wlkr-status-bar-link-text { min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; }
.wlkr-status-bar-link svg { flex: none; width: var(--wlkr-control-icon-xs); height: var(--wlkr-control-icon-xs); }
.wlkr-status-bar-link[aria-expanded=true] { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
.wlkr-status-bar-link:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }
.wlkr-status-bar-link:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-status-bar-link:not([aria-expanded=true]):active { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-status-bar-link:not([aria-expanded=true]):hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-status-bar-link { transition: none; }
  .wlkr-status-bar-link:active { transform: none; }
}
`

/** A footer link. Without `href` it is a button, so it can open a Popover or Sheet. */
export function StatusBarLink({ className, href, children, title, ...props }: StatusBarLinkProps) {
  const classes = cn("wlkr-status-bar-link", className)
  const label = typeof children === "string" ? children : undefined
  const content = React.Children.map(children, child => typeof child === "string" ? <span className="wlkr-status-bar-link-text">{child}</span> : child)
  if (href !== undefined) return <a {...props} href={href} title={title ?? label} className={classes}>{content}</a>
  return <button {...props as unknown as React.ComponentProps<"button">} type="button" title={title ?? label} className={classes}>{content}</button>
}

/** The links strip. It marks the edges that have links clipped beyond them, so the fade shows only where more can be scrolled to. */
function StatusBarLinks({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLElement>(null)

  React.useLayoutEffect(() => {
    const strip = ref.current
    if (!strip) return
    const update = () => {
      const hidden = strip.scrollWidth - strip.clientWidth
      // In right-to-left text scrollLeft starts at zero on the right and goes negative, so the left edge is the one that is hidden.
      const left = getComputedStyle(strip).direction === "rtl" ? strip.scrollLeft + hidden : strip.scrollLeft
      strip.toggleAttribute("data-clip-left", left > 1)
      strip.toggleAttribute("data-clip-right", hidden - left > 1)
    }
    const observer = new ResizeObserver(update)
    observer.observe(strip)
    Array.from(strip.children).forEach(child => observer.observe(child))
    update()
    strip.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      strip.removeEventListener("scroll", update)
    }
  }, [children])

  return <nav ref={ref} aria-label={label} className="wlkr-status-bar-links">{children}</nav>
}

/** The footer strip: a status on one side, links and a version on the other. It stays on one line at every width: the status truncates, and the links scroll sideways. */
export function StatusBar({ status, children, meta, label = "Footer", className, ...props }: StatusBarProps) {
  return <>
    <style href="wlkr-status-bar" precedence="default">{styles}</style>
    <footer {...props} className={cn("wlkr-status-bar", className)}>
      <div className="wlkr-status-bar-status"><span className="wlkr-status-bar-status-text">{status}</span></div>
      {(children || meta) && <div className="wlkr-status-bar-end">
        {children && <StatusBarLinks label={label}>{children}</StatusBarLinks>}
        {meta && <span className="wlkr-status-bar-meta" title={typeof meta === "string" ? meta : undefined}>{meta}</span>}
      </div>}
    </footer>
  </>
}
