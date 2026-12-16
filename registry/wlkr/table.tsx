import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, focus, space, text, weight } from "./tokens.stylex"

type Native<T extends keyof React.JSX.IntrinsicElements> = Omit<React.ComponentProps<T>, "style">

export type TableProps = Native<"table"> & {
  scrollLabel?: string
  /** Where the table's scroll container sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type TableHeadProps = Native<"th"> & { numeric?: boolean }
export type TableCellProps = Native<"td"> & { numeric?: boolean }
export type TableEmptyProps = Omit<Native<"td">, "colSpan"> & {
  /** The number of columns the row spans. Match the header. */
  colSpan: number
}

/** Values only Table has. Everything else comes from the tokens. */
const local = {
  leading: 1.4,
}


const styles = stylex.create({
  scroll: {
    boxSizing: "border-box",
    maxInlineSize: "100%",
    minInlineSize: 0,
    overflowX: "auto",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  table: {
    inlineSize: "100%",
    borderCollapse: "collapse",
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontSize: control.textMd,
    lineHeight: local.leading,
  },
  // The sections hand two values down to their rows and cells as custom properties, so every part stays a server
  // component: the head's ink and height for its header cells, and the body's rule between rows.
  head: {
    "--wlkr-table-head-ink": color.contentSecondary,
    "--wlkr-table-head-h": space[10],
    borderBlockEndWidth: control.border,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: color.borderSubtle,
  },
  body: { "--wlkr-table-row-rule": control.border },
  foot: {
    borderBlockStartWidth: control.border,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: color.borderSubtle,
    backgroundColor: color.fillSubtle,
  },
  /** A rule above every body row but the first. Outside a body its width falls back to 0, so nothing is drawn. */
  row: {
    borderBlockStartWidth: { default: null, ":not(:first-child)": "var(--wlkr-table-row-rule, 0px)" },
    borderBlockStartStyle: { default: null, ":not(:first-child)": "solid" },
    borderBlockStartColor: { default: null, ":not(:first-child)": color.borderSubtle },
  },
  cell: {
    boxSizing: "border-box",
    blockSize: control.hMd,
    paddingBlock: space[2],
    paddingInline: space[2],
    textAlign: "start",
    verticalAlign: "middle",
  },
  /** Words get a floor so a numeric column cannot squeeze them; the table scrolls sideways past it instead. */
  words: { minInlineSize: `calc(${control.hMd} * 4)` },
  numeric: { textAlign: "end", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" },
  /** Header cells inside the head take the secondary ink; row headers keep the table's. */
  heading: { fontWeight: weight.medium, color: "var(--wlkr-table-head-ink, currentcolor)" },
  /** Header cells in the head stand a little taller than body rows. */
  headCell: { blockSize: `var(--wlkr-table-head-h, ${control.hMd})` },
  empty: {
    blockSize: "auto",
    paddingBlock: space[6],
    paddingInline: space[2],
    color: color.contentSecondary,
    textAlign: "center",
  },
  caption: {
    paddingBlockStart: space[4],
    paddingBlockEnd: 0,
    paddingInline: 0,
    color: color.contentSecondary,
    fontSize: text.md,
    textAlign: "start",
    captionSide: "bottom",
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function Table({ className, scrollLabel, xstyle, ...props }: TableProps) {
  return <div {...stylex.props(styles.scroll, xstyle)} tabIndex={scrollLabel ? 0 : undefined} role={scrollLabel ? "region" : undefined} aria-label={scrollLabel}>
    <table {...props} {...withClass(stylex.props(styles.table), className)} />
  </div>
}

export function TableHeader({ className, ...props }: Native<"thead">) { return <thead {...props} {...withClass(stylex.props(styles.head), className)} /> }
export function TableBody({ className, ...props }: Native<"tbody">) { return <tbody {...props} {...withClass(stylex.props(styles.body), className)} /> }
export function TableFooter({ className, ...props }: Native<"tfoot">) { return <tfoot {...props} {...withClass(stylex.props(styles.foot), className)} /> }
export function TableRow({ className, ...props }: Native<"tr">) { return <tr {...props} {...withClass(stylex.props(styles.row), className)} /> }
export function TableCaption({ className, ...props }: Native<"caption">) { return <caption {...props} {...withClass(stylex.props(styles.caption), className)} /> }
export function TableHead({ numeric, scope = "col", className, ...props }: TableHeadProps) {
  return <th {...props} {...withClass(stylex.props(styles.cell, numeric ? styles.numeric : styles.words, styles.heading, styles.headCell), className)} scope={scope} data-numeric={numeric || undefined} />
}
export function TableCell({ numeric, className, ...props }: TableCellProps) {
  return <td {...props} {...withClass(stylex.props(styles.cell, numeric ? styles.numeric : styles.words), className)} data-numeric={numeric || undefined} />
}
/** A full-width row for an empty table. Put it in a TableBody in place of the rows. */
export function TableEmpty({ colSpan, className, ...props }: TableEmptyProps) {
  return <tr {...stylex.props(styles.row)}><td {...props} colSpan={colSpan} {...withClass(stylex.props(styles.cell, styles.words, styles.empty), className)} /></tr>
}
