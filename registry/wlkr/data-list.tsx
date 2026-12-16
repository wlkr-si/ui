"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, font, space, text } from "./tokens.stylex"

export type DataListProps = Omit<React.ComponentProps<"dl">, "style"> & {
  orientation?: "horizontal" | "vertical"
  size?: "sm" | "default"
  dividers?: boolean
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

type Layout = Required<Pick<DataListProps, "orientation" | "size" | "dividers">>
/** The list's layout, read by each item so it can pick its own styles. */
const DataListLayout = React.createContext<Layout>({ orientation: "horizontal", size: "default", dividers: false })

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
  rootSm: { gap: space[2], fontSize: text.sm },
  item: {
    display: "grid",
    gridTemplateColumns: `${local.labelWidth} minmax(0, 1fr)`,
    alignItems: "baseline",
    rowGap: space["0_5"],
    columnGap: space[4],
    minInlineSize: 0,
  },
  itemSm: { gridTemplateColumns: `${local.labelWidthSm} minmax(0, 1fr)` },
  itemStacked: { gridTemplateColumns: "minmax(0, 1fr)" },
  /** A hairline above every item but the first, with the list's gap beneath it. */
  divided: {
    paddingBlockStart: { default: null, ":not(:first-child)": space[3] },
    borderBlockStartWidth: { default: null, ":not(:first-child)": control.border },
    borderBlockStartStyle: { default: null, ":not(:first-child)": "solid" },
    borderBlockStartColor: { default: null, ":not(:first-child)": color.borderSubtle },
  },
  dividedSm: { paddingBlockStart: { default: null, ":not(:first-child)": space[2] } },
  label: { color: color.contentSecondary, overflowWrap: "anywhere" },
  labelStacked: { fontSize: text.xs },
  value: { margin: 0, minInlineSize: 0, color: color.contentPrimary, overflowWrap: "anywhere" },
  tabular: { fontVariantNumeric: "tabular-nums" },
  mono: { fontFamily: font.mono, fontSize: text.sm, fontVariantNumeric: "tabular-nums" },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function DataList({ orientation = "horizontal", size = "default", dividers = false, className, xstyle, children, ...props }: DataListProps) {
  const layout = React.useMemo(() => ({ orientation, size, dividers }), [orientation, size, dividers])
  return <dl {...props} {...withClass(stylex.props(styles.root, size === "sm" && styles.rootSm, xstyle), className)} data-orientation={orientation} data-size={size} data-dividers={dividers || undefined}>
    <DataListLayout.Provider value={layout}>{children}</DataListLayout.Provider>
  </dl>
}

export function DataListItem({ label, mono, tabular, children, className, ...props }: DataListItemProps) {
  const { orientation, size, dividers } = React.useContext(DataListLayout)
  const stacked = orientation === "vertical"
  const sm = size === "sm"
  return <div {...props} {...withClass(stylex.props(styles.item, sm && styles.itemSm, stacked && styles.itemStacked, dividers && styles.divided, dividers && sm && styles.dividedSm), className)}>
    <dt {...stylex.props(styles.label, stacked && styles.labelStacked)}>{label}</dt>
    <dd {...stylex.props(styles.value, tabular && styles.tabular, mono && styles.mono)}>{children}</dd>
  </div>
}
