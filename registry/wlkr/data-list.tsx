import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, font, space, text } from "./tokens.stylex"

export type DataListProps = Omit<React.ComponentProps<"dl">, "style"> & {
  orientation?: "horizontal" | "vertical"
  size?: "sm" | "default"
  dividers?: boolean
  /** Names on the left and values against the right edge, with figures lined up: for receipts, totals and ledgers. */
  ledger?: boolean
  /** Where the list sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type DataListItemProps = Omit<React.ComponentProps<"div">, "children" | "style"> & {
  label: React.ReactNode
  children: React.ReactNode
  /** Sets the value in mono, for ids, hashes and code. */
  mono?: boolean
  /** Keeps the page font and lines the figures up, for amounts, counts and dates. */
  tabular?: boolean
}

/** Values only Data List has. Everything else comes from the tokens. */
const local = {
  leading: 1.4,
  /** The label column beside the values. */
  labelWidth: "9rem",
  labelWidthSm: "7.5rem",
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    gap: space[3],
    inlineSize: "100%",
    minInlineSize: 0,
    margin: 0,
    fontFamily: "inherit",
    fontSize: text.md,
    lineHeight: local.leading,
  },
  /** The list hands its layout to its items through these, so it can stay a server component. */
  layout: {
    "--wlkr-data-list-columns": `${local.labelWidth} minmax(0, 1fr)`,
    "--wlkr-data-list-label-size": "1em",
    "--wlkr-data-list-rule": "0px",
    "--wlkr-data-list-rule-color": color.borderDefault,
    "--wlkr-data-list-rule-gap": "0px",
  },
  rootSm: { gap: space[2], fontSize: text.sm, "--wlkr-data-list-columns": `${local.labelWidthSm} minmax(0, 1fr)` },
  stacked: { "--wlkr-data-list-columns": "minmax(0, 1fr)", "--wlkr-data-list-label-size": text.xs },
  dividers: { "--wlkr-data-list-rule": control.border, "--wlkr-data-list-rule-color": color.borderSubtle, "--wlkr-data-list-rule-gap": space[3] },
  dividersSm: { "--wlkr-data-list-rule-gap": space[2] },
  ledger: { "--wlkr-data-list-columns": "minmax(0, 1fr) auto" },
  item: {
    display: "grid",
    gridTemplateColumns: "var(--wlkr-data-list-columns)",
    alignItems: "baseline",
    rowGap: space["0_5"],
    columnGap: space[4],
    minInlineSize: 0,
  },
  /** With dividers on, a hairline above every item but the first, with the list's gap beneath it. */
  divided: {
    paddingBlockStart: { default: null, ":not(:first-child)": "var(--wlkr-data-list-rule-gap)" },
    borderBlockStartWidth: { default: null, ":not(:first-child)": "var(--wlkr-data-list-rule)" },
    borderBlockStartStyle: { default: null, ":not(:first-child)": "solid" },
    borderBlockStartColor: { default: null, ":not(:first-child)": "var(--wlkr-data-list-rule-color)" },
  },
  label: { color: color.contentSecondary, overflowWrap: "anywhere", fontSize: "var(--wlkr-data-list-label-size)" },
  value: {
    margin: 0,
    minInlineSize: 0,
    color: color.contentPrimary,
    overflowWrap: "anywhere",
    // In a ledger the values sit against the right edge with their figures lined up.
    textAlign: { default: null, ":where([data-ledger] *)": "end" },
    fontVariantNumeric: { default: null, ":where([data-ledger] *)": "tabular-nums" },
  },
  tabular: { fontVariantNumeric: "tabular-nums" },
  /** Mono values take the list's own size, so they match the words beside them. */
  mono: { fontFamily: font.mono, fontVariantNumeric: "tabular-nums" },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function DataList({ orientation = "horizontal", size = "default", dividers = false, ledger = false, className, xstyle, children, ...props }: DataListProps) {
  const sm = size === "sm"
  return <dl {...props} {...withClass(stylex.props(styles.root, styles.layout, sm && styles.rootSm, orientation === "vertical" && styles.stacked, dividers && styles.dividers, dividers && sm && styles.dividersSm, ledger && styles.ledger, xstyle), className)} data-orientation={orientation} data-size={size} data-dividers={dividers || undefined} data-ledger={ledger || undefined}>
    {children}
  </dl>
}

export function DataListItem({ label, mono, tabular, children, className, ...props }: DataListItemProps) {
  return <div {...props} {...withClass(stylex.props(styles.item, styles.divided), className)}>
    <dt {...stylex.props(styles.label)}>{label}</dt>
    <dd {...stylex.props(styles.value, tabular && styles.tabular, mono && styles.mono)}>{children}</dd>
  </div>
}
