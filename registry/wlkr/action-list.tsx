import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@/registry/wlkr/button"
import type { LayoutStyles } from "./layout"
import { color, space } from "./tokens.stylex"

export type ActionListItem = {
  id: string
  icon: React.ReactNode
  label: string
} & (
  | { onSelect: () => void; disabled?: boolean }
  | { onSelect?: never; disabled: true }
)

export type ActionListProps = Omit<React.ComponentProps<"ul">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  items: readonly ActionListItem[]
  /** Where the list sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: { display: "grid", gap: space["1_5"], margin: 0, padding: 0, listStyle: "none" },
  item: { minInlineSize: 0 },
  /** Each suggestion runs the full width of the list. */
  button: { width: "100%" },
  /** The icon sits with the first line when a label wraps. */
  icon: { display: "inline-flex", flex: "none", alignItems: "center", blockSize: "1lh", color: color.contentSecondary },
  label: { minInlineSize: 0, overflowWrap: "anywhere" },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function ActionList({ items, className, xstyle, ...props }: ActionListProps) {
  return <ul {...props} role="list" {...withClass(stylex.props(styles.root, xstyle), className)}>
    {items.map(item => <li key={item.id} {...stylex.props(styles.item)}>
      <Button variant="secondary" align="start" wrap xstyle={styles.button} disabled={item.disabled} onClick={item.onSelect}>
        <span {...stylex.props(styles.icon)} aria-hidden="true">{item.icon}</span>
        <span {...stylex.props(styles.label)}>{item.label}</span>
      </Button>
    </li>)}
  </ul>
}
