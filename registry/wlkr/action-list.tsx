import type * as React from "react"
import { Button } from "@/registry/wlkr/button"
import { cn } from "@/lib/utils"

export type ActionListItem = {
  id: string
  icon: React.ReactNode
  label: string
} & (
  | { onSelect: () => void; disabled?: boolean }
  | { onSelect?: never; disabled: true }
)

export type ActionListProps = Omit<React.ComponentProps<"ul">, "children" | "dangerouslySetInnerHTML"> & {
  items: readonly ActionListItem[]
}

const styles = `
.wlkr-action-list { display: grid; gap: var(--wlkr-space-1_5); margin: 0; padding: 0; list-style: none; }
.wlkr-action-list > li { min-inline-size: 0; }
.wlkr-action-list .wlkr-action-list-button {
  justify-content: flex-start;
  inline-size: 100%;
  block-size: auto;
  min-block-size: var(--wlkr-control-h-md);
  padding-block: var(--wlkr-space-1);
  line-height: 1.3;
  text-align: start;
  white-space: normal;
}
/* The icon sits with the first line when a label wraps. */
.wlkr-action-list-button .wlkr-button-label { align-items: flex-start; }
.wlkr-action-list-button .wlkr-action-list-icon { display: inline-flex; flex: none; align-items: center; block-size: 1lh; color: var(--wlkr-content-secondary); }
.wlkr-action-list-label { min-inline-size: 0; overflow-wrap: anywhere; }
`

export function ActionList({ items, className, ...props }: ActionListProps) {
  return <>
    <style href="wlkr-action-list" precedence="default">{styles}</style>
    <ul {...props} role="list" className={cn("wlkr-action-list", className)}>
      {items.map(item => <li key={item.id}>
        <Button className="wlkr-action-list-button" variant="secondary" disabled={item.disabled} onClick={item.onSelect}>
          <span className="wlkr-action-list-icon" aria-hidden="true">{item.icon}</span>
          <span className="wlkr-action-list-label">{item.label}</span>
        </Button>
      </li>)}
    </ul>
  </>
}
