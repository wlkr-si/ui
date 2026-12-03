"use client"

import type * as React from "react"
import { ArrowUpRight, Check, ChevronRight } from "lucide-react"
import { Progress } from "@/registry/wlkr/progress"
import { cn } from "@/lib/utils"

export type ChecklistItem = {
  id: string
  label: string
  done: boolean
} & (
  | { href: string; onClick?: never; onCheckedChange?: never }
  | { onClick: () => void; href?: never; onCheckedChange?: never }
  | { onCheckedChange: (done: boolean) => void; href?: never; onClick?: never }
  | { href?: never; onClick?: never; onCheckedChange?: never }
)

export type ChecklistProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  items: readonly ChecklistItem[]
  progressLabel?: string
  /** Shown when there are no items. */
  emptyText?: string
}

const styles = `
.wlkr-checklist { display: grid; gap: var(--wlkr-space-2); min-inline-size: 0; font-family: inherit; }
.wlkr-checklist-list { display: grid; gap: var(--wlkr-space-0_5); margin: 0; padding: 0; list-style: none; }
/* In a card the rows' padding hangs outside, so the marks line up with the heading. */
.wlkr-card .wlkr-checklist-list { margin-inline: calc(-1 * var(--wlkr-space-2)); }
.wlkr-checklist-row {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: var(--wlkr-space-2);
  inline-size: 100%;
  min-block-size: var(--wlkr-control-h-md);
  /* One line sits centred in the row; the marks stay with the first line when a label wraps. */
  padding: calc((var(--wlkr-control-h-md) - 1lh) / 2) var(--wlkr-space-2);
  border: 0;
  border-radius: var(--wlkr-radius-md);
  background: transparent;
  color: var(--wlkr-content-primary);
  font-family: inherit;
  font-size: var(--wlkr-control-text-md);
  line-height: 1.35;
  text-align: start;
  text-decoration: none;
}
.wlkr-checklist-row:is(a, button, label) {
  -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  cursor: pointer;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-checklist-row:is(a, button, label):active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-checklist-row:focus-visible, .wlkr-checklist-row:has(input:focus-visible) {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-checklist-name { flex: 1; min-inline-size: 0; overflow-wrap: anywhere; }
.wlkr-checklist-row[data-done] .wlkr-checklist-name { color: var(--wlkr-content-secondary); }
.wlkr-checklist-row[data-done]:is(div, label) .wlkr-checklist-name { text-decoration: line-through; }
.wlkr-checklist-mark {
  box-sizing: border-box;
  display: grid;
  flex: none;
  place-items: center;
  margin-block-start: calc((1lh - var(--wlkr-control-icon-md)) / 2);
  inline-size: var(--wlkr-control-icon-md);
  block-size: var(--wlkr-control-icon-md);
  border: var(--wlkr-control-border) solid var(--wlkr-border-strong);
  border-radius: var(--wlkr-radius-sm);
}
.wlkr-checklist-mark svg { inline-size: var(--wlkr-control-icon-xs); block-size: var(--wlkr-control-icon-xs); }
.wlkr-checklist-row[data-done] .wlkr-checklist-mark {
  border-color: var(--wlkr-action-primary);
  background: var(--wlkr-action-primary);
  color: var(--wlkr-action-primary-ink);
}
.wlkr-checklist-end { flex: none; margin-block-start: calc((1lh - var(--wlkr-control-icon-sm)) / 2); inline-size: var(--wlkr-control-icon-sm); block-size: var(--wlkr-control-icon-sm); color: var(--wlkr-content-secondary); }
.wlkr-checklist-empty { margin: 0; color: var(--wlkr-chart-axis-text); font-size: var(--wlkr-text-xs); }
.wlkr-checklist-sr {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  .wlkr-checklist-row:is(a, button, label):hover { background: var(--wlkr-fill-hover); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-checklist-row:is(a, button, label) { transition: none; }
  .wlkr-checklist-row:is(a, button, label):active { transform: none; }
}
`

function ChecklistRow({ item }: { item: ChecklistItem }) {
  const row = { className: "wlkr-checklist-row", "data-done": item.done || undefined }
  const content = <>
    <span className="wlkr-checklist-mark" aria-hidden="true">{item.done && <Check />}</span>
    <span className="wlkr-checklist-name">{item.label}</span>
    {!item.onCheckedChange && <span className="wlkr-checklist-sr">{item.done ? "Done" : "To do"}</span>}
  </>

  if (item.onCheckedChange) return <label {...row}>
    <input className="wlkr-checklist-sr" type="checkbox" checked={item.done} onChange={event => item.onCheckedChange(event.currentTarget.checked)} />
    {content}
  </label>

  if (item.href !== undefined) return <a {...row} href={item.href}>
    {content}<ArrowUpRight className="wlkr-checklist-end" aria-hidden="true" />
  </a>

  if (item.onClick) return <button {...row} type="button" onClick={item.onClick}>
    {content}<ChevronRight className="wlkr-checklist-end" aria-hidden="true" />
  </button>

  return <div {...row}>{content}</div>
}

export function Checklist({ items, progressLabel = "Tasks complete", emptyText = "No tasks", className, ...props }: ChecklistProps) {
  const complete = items.filter(item => item.done).length

  return <>
    <style href="wlkr-checklist" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-checklist", className)}>
      {items.length === 0 ? <p className="wlkr-checklist-empty">{emptyText}</p> : <>
        <Progress label={progressLabel} value={complete} max={items.length} size="xs" hideLabel announce />
        <ul role="list" className="wlkr-checklist-list">
          {items.map(item => <li key={item.id}><ChecklistRow item={item} /></li>)}
        </ul>
      </>}
    </div>
  </>
}
