"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type CrumbItem = { label: string; href?: string }

export type CrumbLinkProps = { href: string; className: string; children: React.ReactNode }

export type CrumbsProps = Omit<React.ComponentPropsWithoutRef<"nav">, "children"> & {
  items: CrumbItem[]
  /** Most items shown before the middle collapses into `…`. Minimum 2. */
  max?: number
  separator?: React.ReactNode
  /** Blinking block caret after the current page. */
  caret?: boolean
  /** Keeps the trail on one line and ends long labels in an ellipsis, for a header or toolbar. */
  truncate?: boolean
  /** Render a router link instead of a plain anchor. */
  renderLink?: (item: CrumbItem, props: CrumbLinkProps) => React.ReactNode
}

const styles = `
.wlkr-crumbs {
  --wlkr-crumbs-blink: 1.06s;
  --wlkr-crumbs-caret-width: .6em;
  --wlkr-crumbs-caret-height: 1.05em;
  box-sizing: border-box; max-width: 100%; min-width: 0;
  color: var(--wlkr-content-secondary); font-family: inherit; font-size: var(--wlkr-text-sm); line-height: 1.5; text-align: start;
}
.wlkr-crumbs-list { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--wlkr-space-2); min-width: 0; margin: 0; padding: 0; list-style: none; }
.wlkr-crumbs-item { display: inline-flex; align-items: baseline; gap: var(--wlkr-space-2); min-width: 0; overflow-wrap: anywhere; }
.wlkr-crumbs-sep { flex: none; color: var(--wlkr-content-tertiary); -webkit-user-select: none; user-select: none; }
.wlkr-crumbs-link {
  position: relative; min-width: 0; border-radius: var(--wlkr-radius-md); color: inherit; text-decoration: none; outline: none;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-crumbs-link::after {
  content: ""; position: absolute; left: 0; right: 0; bottom: calc(-1 * var(--wlkr-control-border)); height: var(--wlkr-control-border);
  background: currentColor; transform: scaleX(0); transform-origin: 0 50%; transition: transform var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-crumbs-link:focus-visible::after { transform: scaleX(1); }
.wlkr-crumbs-text { min-width: 0; color: inherit; }
.wlkr-crumbs-current { display: inline-flex; align-items: baseline; min-width: 0; color: var(--wlkr-content-primary); font-weight: var(--wlkr-weight-medium); }
.wlkr-crumbs-caret { display: inline-block; flex: none; align-self: center; width: var(--wlkr-crumbs-caret-width); height: var(--wlkr-crumbs-caret-height); margin-left: var(--wlkr-space-0_5); background: var(--wlkr-brand); }
.wlkr-crumbs-more {
  padding: 0 var(--wlkr-space-1); border: 0; border-radius: var(--wlkr-radius-md); background: none; color: inherit; font: inherit; line-height: inherit; cursor: pointer;
  -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-crumbs-more:active { background: var(--wlkr-fill-active); }
:is(.wlkr-crumbs-link, .wlkr-crumbs-more):focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

/* One line: the trail keeps its height and long labels end in an ellipsis, as in a header. */
.wlkr-crumbs[data-truncate] .wlkr-crumbs-list { flex-wrap: nowrap; overflow: hidden; }
.wlkr-crumbs[data-truncate] :is(.wlkr-crumbs-link, .wlkr-crumbs-more):focus-visible { outline-offset: calc(-1 * var(--wlkr-focus-width)); }
/* Every level shrinks in proportion to its length, so each keeps a readable start. */
.wlkr-crumbs[data-truncate] .wlkr-crumbs-item { flex: 0 1 auto; overflow: hidden; overflow-wrap: normal; white-space: nowrap; }
.wlkr-crumbs[data-truncate] :is(.wlkr-crumbs-link, .wlkr-crumbs-text, .wlkr-crumbs-label) { overflow: hidden; text-overflow: ellipsis; }
.wlkr-crumbs[data-truncate] .wlkr-crumbs-current { overflow: hidden; }

@media (hover: hover) and (pointer: fine) {
  :is(.wlkr-crumbs-link, .wlkr-crumbs-more):hover { color: var(--wlkr-content-primary); }
  .wlkr-crumbs-link:hover::after { transform: scaleX(1); }
  .wlkr-crumbs-more:hover { background: var(--wlkr-fill-hover); }
}
@keyframes wlkr-crumbs-blink { 0%, 49.9% { opacity: 1 } 50%, 100% { opacity: 0 } }
@keyframes wlkr-crumbs-in { from { opacity: 0 } to { opacity: 1 } }
@media (prefers-reduced-motion: no-preference) {
  .wlkr-crumbs-caret { animation: wlkr-crumbs-blink var(--wlkr-crumbs-blink) steps(1, end) infinite; }
  .wlkr-crumbs-item[data-revealed] { animation: wlkr-crumbs-in var(--wlkr-duration-base) var(--wlkr-ease-out) both; }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-crumbs-link, .wlkr-crumbs-link::after, .wlkr-crumbs-more { transition: none; }
}
`

/** A path-like breadcrumb. Earlier segments link back; the current page can carry a block caret. */
export function Crumbs({ items, max = 4, separator = "/", caret = true, truncate = false, renderLink, className, "aria-label": ariaLabel = "Breadcrumb", ...props }: CrumbsProps) {
  const [expanded, setExpanded] = React.useState(false)
  const listRef = React.useRef<HTMLOListElement>(null)
  const frame = React.useRef<number | null>(null)
  const id = React.useId()

  React.useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
  }, [])

  const limit = Math.max(2, Math.floor(max))
  const collapsible = items.length > limit
  const collapsed = collapsible && !expanded
  const tail = limit - 1
  const hiddenEnd = items.length - tail

  const expand = () => {
    setExpanded(true)
    frame.current = requestAnimationFrame(() => {
      frame.current = null
      const list = listRef.current
      const first = list?.querySelector<HTMLElement>("[data-revealed] a, [data-revealed] button") ?? list?.querySelector<HTMLElement>("a, button")
      first?.focus()
    })
  }

  const renderItem = (item: CrumbItem, index: number, revealed: boolean) => {
    const last = index === items.length - 1
    const linkProps: CrumbLinkProps | null = !last && item.href ? { href: item.href, className: "wlkr-crumbs-link", children: item.label } : null
    return (
      <li key={`${id}-${index}`} className="wlkr-crumbs-item" data-index={index} data-revealed={revealed || undefined}>
        {index > 0 && <span className="wlkr-crumbs-sep" aria-hidden="true">{separator}</span>}
        {last ? (
          <span className="wlkr-crumbs-current" aria-current="page">
            <span className="wlkr-crumbs-label" title={truncate ? item.label : undefined}>{item.label}</span>
            {caret && <span className="wlkr-crumbs-caret" aria-hidden="true" />}
          </span>
        ) : linkProps ? (
          renderLink ? renderLink(item, linkProps) : <a href={linkProps.href} className={linkProps.className}>{linkProps.children}</a>
        ) : (
          <span className="wlkr-crumbs-text">{item.label}</span>
        )}
      </li>
    )
  }

  const hiddenCount = hiddenEnd - 1

  return (
    <nav {...props} aria-label={ariaLabel} className={cn("wlkr-crumbs", className)} data-truncate={truncate || undefined}>
      <style href="wlkr-crumbs" precedence="default">{styles}</style>
      <ol ref={listRef} className="wlkr-crumbs-list">
        {collapsed ? (
          <>
            {renderItem(items[0], 0, false)}
            <li className="wlkr-crumbs-item">
              <span className="wlkr-crumbs-sep" aria-hidden="true">{separator}</span>
              <button
                type="button"
                className="wlkr-crumbs-more"
                aria-expanded={false}
                aria-label={`Show ${hiddenCount} more ${hiddenCount === 1 ? "level" : "levels"}`}
                onClick={expand}
              >
                …
              </button>
            </li>
            {items.slice(hiddenEnd).map((item, i) => renderItem(item, hiddenEnd + i, false))}
          </>
        ) : (
          items.map((item, i) => renderItem(item, i, expanded && i > 0 && i < hiddenEnd))
        )}
      </ol>
    </nav>
  )
}
