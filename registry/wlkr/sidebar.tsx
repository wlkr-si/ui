"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { Badge } from "@/registry/wlkr/badge"
import { cn } from "@/lib/utils"

export type SidebarItem = {
  id: string
  label: string
  icon?: React.ReactNode
  /** Renders a link. Without it the item is a button. */
  href?: string
  /** Shown as a badge at the end of the row. Zero is hidden. */
  count?: number
}

export type SidebarGroup = {
  id: string
  /** Groups without a label cannot collapse. */
  label?: string
  items: readonly SidebarItem[]
  collapsible?: boolean
  defaultOpen?: boolean
}

export type SidebarProps = Omit<React.ComponentProps<"nav">, "children" | "title" | "onSelect"> & {
  /** Names the section, shown above the pages and used as the landmark name. */
  title: string
  groups: readonly SidebarGroup[]
  /** The id of the page being shown. */
  current?: string
  onSelect?: (id: string, event: React.MouseEvent<HTMLElement>) => void
}

const styles = `
.wlkr-sidebar {
  box-sizing: border-box; display: flex; flex-direction: column; gap: var(--wlkr-space-3);
  width: var(--wlkr-layout-sidebar-w); height: 100%; min-height: 0; padding: var(--wlkr-space-3) var(--wlkr-space-2); overflow: hidden auto; overscroll-behavior: contain;
    background: var(--wlkr-surface-page); color: var(--wlkr-content-primary); font-family: inherit; text-align: start;
}
.wlkr-sidebar-title {
  flex: none; margin: 0; padding: 0 var(--wlkr-control-px-sm); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-semibold); line-height: var(--wlkr-control-h-lg);
}
.wlkr-sidebar-group { display: flex; flex: none; flex-direction: column; gap: var(--wlkr-space-0_5); min-width: 0; }
.wlkr-sidebar-list { display: flex; flex-direction: column; gap: var(--wlkr-space-0_5); margin: 0; padding: 0; list-style: none; }
.wlkr-sidebar-list[hidden] { display: none; }
.wlkr-sidebar-heading { margin: 0; font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-medium); line-height: 1.4; color: var(--wlkr-content-secondary); }
.wlkr-sidebar-label, .wlkr-sidebar-toggle {
  box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: var(--wlkr-control-gap-sm);
  width: 100%; height: var(--wlkr-control-h-sm); padding: 0 var(--wlkr-control-px-sm);
}
.wlkr-sidebar-toggle {
  border: 0; border-radius: var(--wlkr-radius-md); background: transparent; color: inherit; font: inherit; text-align: start;
  cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-sidebar-heading-text { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wlkr-sidebar-toggle svg { flex: none; width: var(--wlkr-control-icon-sm); height: var(--wlkr-control-icon-sm); transition: transform var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-sidebar-toggle[aria-expanded=false] svg { transform: rotate(-90deg); }

.wlkr-sidebar-item {
  box-sizing: border-box; display: flex; align-items: center; gap: var(--wlkr-control-gap-lg);
  width: 100%; height: var(--wlkr-control-h-md); padding: 0 var(--wlkr-control-px-sm);
  border: 0; border-radius: var(--wlkr-radius-md); background: transparent; color: var(--wlkr-content-secondary);
  font-family: inherit; font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
  text-align: start; text-decoration: none; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-sidebar-icon { display: inline-grid; flex: none; place-items: center; }
.wlkr-sidebar-icon svg { width: var(--wlkr-control-icon-md); height: var(--wlkr-control-icon-md); }
.wlkr-sidebar-text { flex: auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wlkr-sidebar-item > .wlkr-badge { margin-inline-end: calc(-1 * var(--wlkr-space-1)); }
.wlkr-sidebar-item[aria-current] { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
:is(.wlkr-sidebar-item, .wlkr-sidebar-toggle):focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }

/* In the frame's drawer the sheet supplies the surface and edges, and rows grow for fingers. */
.wlkr-app-shell-drawer .wlkr-sidebar { width: auto; height: auto; padding: 0; overflow: visible; border-right: 0; background: transparent; }
.wlkr-app-shell-drawer .wlkr-sidebar-item { height: var(--wlkr-control-h-lg); }

/* Every control answers a press the same way; touch has no hover, so the press also shows a fill. */
.wlkr-sidebar-item:active, .wlkr-sidebar-toggle:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-sidebar-item:not([aria-current]):active, .wlkr-sidebar-toggle:active { background: var(--wlkr-fill-active); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-sidebar-item:not([aria-current]):hover, .wlkr-sidebar-toggle:hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-sidebar-item, .wlkr-sidebar-toggle, .wlkr-sidebar-toggle svg { transition: none; }
  .wlkr-sidebar-item:active, .wlkr-sidebar-toggle:active { transform: none; }
}
`

function Group({ group, current, onSelect }: { group: SidebarGroup } & Pick<SidebarProps, "current" | "onSelect">) {
  const id = React.useId()
  const collapsible = Boolean(group.collapsible && group.label)
  const [open, setOpen] = React.useState(group.defaultOpen ?? true)

  return <div className="wlkr-sidebar-group">
    {group.label && <h3 className="wlkr-sidebar-heading" id={`${id}-label`}>
      {collapsible
        ? <button type="button" className="wlkr-sidebar-toggle" aria-expanded={open} aria-controls={`${id}-list`} onClick={() => setOpen(!open)}>
            <span className="wlkr-sidebar-heading-text" title={group.label}>{group.label}</span>
            <ChevronDown aria-hidden="true" />
          </button>
        : <span className="wlkr-sidebar-label"><span className="wlkr-sidebar-heading-text" title={group.label}>{group.label}</span></span>}
    </h3>}
    <ul className="wlkr-sidebar-list" id={`${id}-list`} aria-labelledby={group.label ? `${id}-label` : undefined} hidden={collapsible && !open}>
      {group.items.map(item => {
        const shared = {
          className: "wlkr-sidebar-item",
          title: item.label,
          "aria-current": item.id === current ? "page" as const : undefined,
          "data-app-shell-close": true,
          onClick: (event: React.MouseEvent<HTMLElement>) => onSelect?.(item.id, event),
        }
        const content = <>
          {item.icon && <span className="wlkr-sidebar-icon" aria-hidden="true">{item.icon}</span>}
          <span className="wlkr-sidebar-text">{item.label}</span>
          {Boolean(item.count) && <Badge variant="count">{item.count!}</Badge>}
        </>
        return <li key={item.id}>
          {item.href !== undefined
            ? <a {...shared} href={item.href}>{content}</a>
            : <button {...shared} type="button">{content}</button>}
        </li>
      })}
    </ul>
  </div>
}

/** A titled list of pages in labelled groups, with icons, a current page and count badges. Groups can collapse. */
export function Sidebar({ title, groups, current, onSelect, className, ...props }: SidebarProps) {
  return <>
    <style href="wlkr-sidebar" precedence="default">{styles}</style>
    <nav aria-label={title} {...props} className={cn("wlkr-sidebar", className)}>
      <h2 className="wlkr-sidebar-title">{title}</h2>
      {groups.filter(group => group.items.length > 0).map(group => <Group key={group.id} group={group} current={current} onSelect={onSelect} />)}
    </nav>
  </>
}
