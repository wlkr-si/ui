"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export type TabsSize = "xs" | "sm" | "default" | "lg"

export type TabItem = {
  value: string
  label: string
  icon?: React.ReactNode
  panel: React.ReactNode
  disabled?: boolean
  closable?: boolean
}

type TabsName = { "aria-label": string } | { "aria-labelledby": string }
export type TabsProps = Omit<React.ComponentProps<"div">, "children" | "defaultValue" | "onChange"> & TabsName & {
  items: readonly TabItem[]
  size?: TabsSize
  variant?: "default" | "views"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onClose?: (value: string) => void
  /** Controls pinned after the tabs, such as a button that opens another view. */
  end?: React.ReactNode
}

const styles = `
.wlkr-tabs {
  --wlkr-tabs-height: var(--wlkr-control-h-md);
  --wlkr-tabs-padding: var(--wlkr-control-px-md);
  --wlkr-tabs-gap: var(--wlkr-control-gap-md);
  --wlkr-tabs-text: var(--wlkr-control-text-md);
  --wlkr-tabs-icon: var(--wlkr-control-icon-md);
  --wlkr-tabs-radius: var(--wlkr-radius-md);
  --wlkr-tabs-focus-space: calc(var(--wlkr-focus-width) + var(--wlkr-focus-offset));
  --wlkr-tabs-label-max: calc(var(--wlkr-space-20) * 2.5);
  --wlkr-tabs-fade: var(--wlkr-space-8);
  display: grid; min-inline-size: 0;
  color: var(--wlkr-content-primary); font-family: inherit;
}
.wlkr-tabs[data-size=xs] {
  --wlkr-tabs-height: var(--wlkr-control-h-xs);
  --wlkr-tabs-padding: var(--wlkr-control-px-xs);
  --wlkr-tabs-gap: var(--wlkr-control-gap-xs);
  --wlkr-tabs-text: var(--wlkr-control-text-xs);
  --wlkr-tabs-icon: var(--wlkr-control-icon-xs);
  --wlkr-tabs-radius: var(--wlkr-radius-sm);
}
.wlkr-tabs[data-size=sm] {
  --wlkr-tabs-height: var(--wlkr-control-h-sm);
  --wlkr-tabs-padding: var(--wlkr-control-px-sm);
  --wlkr-tabs-gap: var(--wlkr-control-gap-sm);
  --wlkr-tabs-text: var(--wlkr-control-text-sm);
  --wlkr-tabs-icon: var(--wlkr-control-icon-sm);
}
.wlkr-tabs[data-size=lg] {
  --wlkr-tabs-height: var(--wlkr-control-h-lg);
  --wlkr-tabs-padding: var(--wlkr-control-px-lg);
  --wlkr-tabs-gap: var(--wlkr-control-gap-lg);
  --wlkr-tabs-text: var(--wlkr-control-text-lg);
  --wlkr-tabs-icon: var(--wlkr-control-icon-lg);
}
.wlkr-tabs-bar { display: flex; align-items: center; min-inline-size: 0; }
/* Only a strip with end controls measures itself; plain tabs keep their natural width. */
.wlkr-tabs-bar:has(> .wlkr-tabs-end) { container: wlkr-tabs-bar / inline-size; }
.wlkr-tabs-bar > .wlkr-tabs-list { flex: 1 1 0; }
.wlkr-tabs-end { display: flex; flex: none; align-items: center; gap: var(--wlkr-space-2); padding-inline-start: var(--wlkr-space-2); }
.wlkr-tabs-list {
  box-sizing: border-box; display: flex; min-inline-size: 0; align-items: center; gap: var(--wlkr-space-1);
  overflow-x: auto; overscroll-behavior-inline: contain; padding: var(--wlkr-tabs-focus-space);
  border-block-end: var(--wlkr-control-border) solid var(--wlkr-border-subtle);
  scroll-padding-inline: var(--wlkr-tabs-fade);
}
/* The side with hidden tabs fades out. The second mask layer keeps the hairline whole. */
.wlkr-tabs-list:is([data-fade-left], [data-fade-right]) {
  --wlkr-tabs-fade-from: currentColor; --wlkr-tabs-fade-to: currentColor;
  mask-image:
    linear-gradient(to right, var(--wlkr-tabs-fade-from), currentColor var(--wlkr-tabs-fade), currentColor calc(100% - var(--wlkr-tabs-fade)), var(--wlkr-tabs-fade-to)),
    linear-gradient(currentColor, currentColor);
  mask-position: 0 0, 0 100%; mask-size: 100% 100%, 100% var(--wlkr-control-border); mask-repeat: no-repeat;
}
.wlkr-tabs-list[data-fade-left] { --wlkr-tabs-fade-from: transparent; }
.wlkr-tabs-list[data-fade-right] { --wlkr-tabs-fade-to: transparent; }
.wlkr-tabs[data-variant=views] .wlkr-tabs-list { border-block-end: 0; }
.wlkr-tabs-item { display: flex; flex: none; align-items: center; border-radius: var(--wlkr-tabs-radius); }
.wlkr-tabs[data-variant=views] .wlkr-tabs-item {
  box-shadow: inset 0 0 0 var(--wlkr-control-border) var(--wlkr-border-subtle);
  background: var(--wlkr-surface-raised);
}
.wlkr-tabs[data-variant=views] .wlkr-tabs-item:has([aria-selected=true]) {
  box-shadow: inset 0 0 0 var(--wlkr-control-border) var(--wlkr-border-default); background: var(--wlkr-fill-active);
}
.wlkr-tabs-trigger, .wlkr-tabs-close {
  box-sizing: border-box; display: inline-flex; flex: none; align-items: center; justify-content: center;
  gap: var(--wlkr-tabs-gap); block-size: var(--wlkr-tabs-height); padding: 0 var(--wlkr-tabs-padding);
  border: 0; border-radius: var(--wlkr-tabs-radius); background: transparent; color: var(--wlkr-content-secondary);
  font: inherit; font-size: var(--wlkr-tabs-text); font-weight: var(--wlkr-weight-medium); line-height: 1;
  white-space: nowrap; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-tabs-trigger { position: relative; }
.wlkr-tabs-label { min-inline-size: 0; max-inline-size: var(--wlkr-tabs-label-max); overflow: hidden; text-overflow: ellipsis; line-height: 1.4; }
/* A tab, close button included, always fits inside the strip clear of its fades, so a focused tab is never cut off. */
.wlkr-tabs-item { max-inline-size: calc(100% - 2 * var(--wlkr-tabs-fade)); }
.wlkr-tabs-item > .wlkr-tabs-trigger { min-inline-size: 0; }
.wlkr-tabs-trigger[aria-selected=true] { color: var(--wlkr-content-primary); }
.wlkr-tabs[data-variant=default] .wlkr-tabs-trigger[aria-selected=true]::after {
  content: ''; position: absolute; inset-inline: var(--wlkr-tabs-padding); inset-block-end: 0;
  block-size: calc(var(--wlkr-control-border) * 2); background: var(--wlkr-action-primary);
}
.wlkr-tabs-item:has(> .wlkr-tabs-close) .wlkr-tabs-trigger { padding-inline-end: var(--wlkr-space-2); }
.wlkr-tabs[data-variant=views] .wlkr-tabs-close {
  block-size: var(--wlkr-control-h-xs); inline-size: var(--wlkr-control-h-xs); padding: 0; margin-inline-end: var(--wlkr-space-1);
}
.wlkr-tabs-icon, .wlkr-tabs-icon > svg, .wlkr-tabs-close > svg {
  display: block; flex: none; inline-size: var(--wlkr-tabs-icon); block-size: var(--wlkr-tabs-icon);
}
.wlkr-tabs-close > svg { inline-size: var(--wlkr-control-icon-xs); block-size: var(--wlkr-control-icon-xs); }
.wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close, .wlkr-tabs-panel, .wlkr-tabs-list):focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close):focus-visible { position: relative; z-index: var(--wlkr-z-raised); }
.wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close):enabled:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close):disabled { cursor: default; opacity: var(--wlkr-disabled-opacity); }
.wlkr-tabs-panel { min-inline-size: 0; }
.wlkr-tabs-panel:not(:empty) { margin-block-start: var(--wlkr-space-3); }
.wlkr-tabs-panel[hidden] { display: none; }
@container wlkr-tabs-bar (max-width: 520px) {
  .wlkr-tabs-end-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
@media (hover: hover) and (pointer: fine) {
  .wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close):enabled:hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close) { transition: none; }
  .wlkr-tabs :is(.wlkr-tabs-trigger, .wlkr-tabs-close):enabled:active { transform: none; }
}
`

function revealTab(list: HTMLDivElement, tab: HTMLButtonElement) {
  const item = (tab.parentElement ?? tab).getBoundingClientRect()
  const strip = list.getBoundingClientRect()
  // The scroll padding is the width of the edge fade, so the revealed tab lands clear of it.
  const inset = parseFloat(getComputedStyle(list).scrollPaddingInlineStart)
  const left = item.left - strip.left - inset
  const right = item.right - strip.right + inset
  if (left < 0) list.scrollBy({ left })
  else if (right > 0) list.scrollBy({ left: Math.min(right, left) })
}

/** Marks the sides of the strip that have tabs scrolled out of view. */
function markHiddenTabs(list: HTMLDivElement) {
  const strip = list.getBoundingClientRect()
  const tabs = Array.from(list.children, tab => tab.getBoundingClientRect())
  list.toggleAttribute("data-fade-left", tabs.some(tab => tab.left < strip.left - 1))
  list.toggleAttribute("data-fade-right", tabs.some(tab => tab.right > strip.right + 1))
}

/** The words of an end control. A narrow strip keeps them for screen readers and shows the icon alone. */
export function TabsEndLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span {...props} className={cn("wlkr-tabs-end-label", className)} />
}

export function Tabs({
  items, size = "default", variant = "default", value, defaultValue, onValueChange, onClose, end,
  "aria-label": label, "aria-labelledby": labelledBy, className, ...props
}: TabsProps) {
  const id = React.useId()
  const [localValue, setLocalValue] = React.useState(defaultValue)
  const list = React.useRef<HTMLDivElement>(null)
  const triggers = React.useRef(new Map<string, HTMLButtonElement>())
  const enabled = items.filter(item => !item.disabled)
  const selected = enabled.find(item => item.value === (value ?? localValue))?.value ?? enabled[0]?.value

  React.useLayoutEffect(() => {
    const tab = selected === undefined ? undefined : triggers.current.get(selected)
    if (list.current && tab) revealTab(list.current, tab)
  }, [selected])

  // Runs after every render, since tabs may have been added, closed or renamed.
  React.useLayoutEffect(() => {
    const strip = list.current
    if (!strip) return
    const observer = new ResizeObserver(() => markHiddenTabs(strip))
    for (const element of [strip, ...strip.children]) observer.observe(element)
    markHiddenTabs(strip)
    return () => observer.disconnect()
  })

  function select(next: string) {
    if (value === undefined) setLocalValue(next)
    if (next !== selected) onValueChange?.(next)
  }

  function focusTab(next: string | undefined) {
    const tab = next === undefined ? list.current : triggers.current.get(next)
    tab?.focus({ preventScroll: true })
  }

  function close(item: TabItem) {
    if (variant !== "views" || !item.closable || !onClose) return
    if (item.value === selected) {
      const index = items.indexOf(item)
      const next = items.slice(index + 1).find(tab => !tab.disabled)
        ?? items.slice(0, index).findLast(tab => !tab.disabled)
      focusTab(next?.value)
      if (next) select(next.value)
    } else {
      focusTab(selected)
    }
    onClose(item.value)
  }

  function handleKey(event: React.KeyboardEvent<HTMLButtonElement>, item: TabItem) {
    if (event.key === "Delete" && variant === "views" && item.closable && onClose) {
      event.preventDefault()
      close(item)
      return
    }

    const index = enabled.indexOf(item)
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    let next: TabItem | undefined
    switch (event.key) {
      case "Home": next = enabled[0]; break
      case "End": next = enabled.at(-1); break
      case "ArrowLeft":
      case "ArrowRight": {
        const step = (event.key === "ArrowRight") !== rtl ? 1 : -1
        next = enabled[(index + step + enabled.length) % enabled.length]
        break
      }
    }
    if (next) {
      event.preventDefault()
      select(next.value)
      focusTab(next.value)
    }
  }

  return <>
    <style href="wlkr-tabs" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-tabs", className)} data-size={size} data-variant={variant}>
      <div className="wlkr-tabs-bar">
        <div ref={list} className="wlkr-tabs-list" role="tablist" aria-label={label} aria-labelledby={labelledBy} tabIndex={-1} onScroll={event => markHiddenTabs(event.currentTarget)}>
          {items.map((item, index) => <div key={item.value} className="wlkr-tabs-item" role="presentation">
            <button
              ref={node => {
                if (node) triggers.current.set(item.value, node)
                else triggers.current.delete(item.value)
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={item.value === selected}
              aria-controls={`${id}-panel-${index}`}
              className="wlkr-tabs-trigger"
              title={item.label}
              disabled={item.disabled}
              tabIndex={item.value === selected ? 0 : -1}
              onClick={() => select(item.value)}
              onFocus={event => { if (list.current) revealTab(list.current, event.currentTarget) }}
              onKeyDown={event => handleKey(event, item)}
            >
              {item.icon && <span className="wlkr-tabs-icon" aria-hidden="true">{item.icon}</span>}
              <span className="wlkr-tabs-label">{item.label}</span>
            </button>
            {variant === "views" && item.closable && onClose && <button
              type="button"
              className="wlkr-tabs-close"
              aria-label={`Close ${item.label}`}
              disabled={item.disabled}
              tabIndex={-1}
              onClick={() => close(item)}
            ><X aria-hidden="true" /></button>}
          </div>)}
        </div>
      {end != null && <div className="wlkr-tabs-end">{end}</div>}
      </div>
      {items.map((item, index) => <div
        key={item.value}
        id={`${id}-panel-${index}`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${index}`}
        className="wlkr-tabs-panel"
        tabIndex={item.panel == null ? undefined : 0}
        hidden={item.value !== selected}
      >{item.panel}</div>)}
    </div>
  </>
}
