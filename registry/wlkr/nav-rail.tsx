"use client"

import * as React from "react"
import { useAppShell } from "@/registry/wlkr/app-shell"
import { Tooltip, TooltipProvider } from "@/registry/wlkr/tooltip"
import { cn } from "@/lib/utils"

export type NavRailItem = {
  id: string
  label: string
  icon: React.ReactNode
  /** Renders a link. Without it the item is a button. */
  href?: string
}

export type NavRailLinkProps = Omit<React.ComponentProps<"a">, "children"> & {
  label: string
  icon: React.ReactNode
  current?: boolean
}

export type NavRailProps = Omit<React.ComponentProps<"nav">, "children" | "onSelect"> & {
  items: readonly NavRailItem[]
  /** The id of the section being shown. */
  current?: string
  onSelect?: (id: string, event: React.MouseEvent<HTMLAnchorElement>) => void
  /** Pinned to the bottom, for settings and help. Fill it with NavRailLink. */
  end?: React.ReactNode
  /** Names the navigation landmark. */
  label?: string
}

const styles = `
.wlkr-nav-rail {
  box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: var(--wlkr-space-1);
  width: var(--wlkr-layout-rail-w); height: 100%; min-height: 0; padding: var(--wlkr-space-3) 0; overflow: hidden auto; overscroll-behavior: contain;
  border-right: var(--wlkr-control-border) solid var(--wlkr-border-default);
  background: var(--wlkr-surface-page); font-family: inherit; scrollbar-width: none;
}
.wlkr-nav-rail-end { display: flex; flex-direction: column; align-items: center; gap: var(--wlkr-space-1); margin-top: auto; padding-top: var(--wlkr-space-3); }
.wlkr-nav-rail-link {
  box-sizing: border-box; display: inline-flex; flex: none; align-items: center; justify-content: center; gap: var(--wlkr-control-gap-lg);
  width: var(--wlkr-control-h-lg); height: var(--wlkr-control-h-lg); padding: 0;
  border: 0; border-radius: var(--wlkr-radius-md); background: transparent; color: var(--wlkr-content-secondary);
  font-family: inherit; font-size: var(--wlkr-control-text-lg); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
  text-decoration: none; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-nav-rail-icon { display: inline-grid; flex: none; place-items: center; }
.wlkr-nav-rail-icon svg { width: var(--wlkr-control-icon-lg); height: var(--wlkr-control-icon-lg); }
.wlkr-nav-rail-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.wlkr-nav-rail-link:is([aria-current], [aria-expanded=true]) { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
.wlkr-nav-rail-link:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }
.wlkr-nav-rail-link:active { transform: scale(var(--wlkr-press-scale)); }

/* In the frame's drawer the rail has room for names, so it reads as a list. */
.wlkr-app-shell-drawer .wlkr-nav-rail {
  align-items: stretch; gap: var(--wlkr-space-0_5); width: auto; height: auto; padding: 0 0 var(--wlkr-space-2); margin-bottom: var(--wlkr-space-2);
  overflow: visible; border-right: 0; border-bottom: var(--wlkr-control-border) solid var(--wlkr-border-subtle); background: transparent;
}
.wlkr-app-shell-drawer .wlkr-nav-rail-end { align-items: stretch; gap: var(--wlkr-space-0_5); padding-top: 0; }
.wlkr-app-shell-drawer .wlkr-nav-rail-link { justify-content: flex-start; width: 100%; padding: 0 var(--wlkr-control-px-sm); }
.wlkr-app-shell-drawer .wlkr-nav-rail-label { position: static; width: auto; height: auto; min-width: 0; overflow: hidden; clip-path: none; text-overflow: ellipsis; }
.wlkr-app-shell-drawer .wlkr-nav-rail-link:focus-visible { outline-offset: calc(-1 * var(--wlkr-focus-width)); }

@media (hover: hover) and (pointer: fine) {
  .wlkr-nav-rail-link:not([aria-current], [aria-expanded=true]):hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-nav-rail-link { transition: none; }
  .wlkr-nav-rail-link:active { transform: none; }
}
`

/** One rail target: an icon named by its tooltip. NavRail renders these for its items; use it directly in the end slot, also as a Popover or Menu trigger. */
export function NavRailLink({ label, icon, current = false, href, className, ...props }: NavRailLinkProps) {
  const inDrawer = useAppShell()?.inDrawer
  const shared = {
    "data-app-shell-close": props["aria-haspopup"] ? undefined : true,
    ...props,
    className: cn("wlkr-nav-rail-link", className),
    "aria-current": current ? "page" as const : props["aria-current"],
  }
  const content = <>
    <span className="wlkr-nav-rail-icon" aria-hidden="true">{icon}</span>
    <span className="wlkr-nav-rail-label">{label}</span>
  </>
  const target = href !== undefined
    ? <a {...shared} href={href}>{content}</a>
    : <button {...shared as unknown as React.ComponentProps<"button">} type="button">{content}</button>
  // The drawer shows the name beside the icon, so a tooltip would only repeat it.
  return inDrawer ? target : <Tooltip label={label} side="right">{target}</Tooltip>
}

/** The narrow column of top-level sections: icon links with tooltips, one marked current, and an end slot. */
export function NavRail({ items, current, onSelect, end, label = "Sections", className, ...props }: NavRailProps) {
  return <>
    <style href="wlkr-nav-rail" precedence="default">{styles}</style>
    <nav {...props} aria-label={label} className={cn("wlkr-nav-rail", className)}>
      <TooltipProvider>
        {items.map(item => <NavRailLink
          key={item.id}
          label={item.label}
          icon={item.icon}
          href={item.href}
          current={item.id === current}
          onClick={event => onSelect?.(item.id, event)}
        />)}
        {end && <div className="wlkr-nav-rail-end">{end}</div>}
      </TooltipProvider>
    </nav>
  </>
}
