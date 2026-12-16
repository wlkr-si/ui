import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, layout, space, text, weight } from "./tokens.stylex"

export type PageLayoutProps = Omit<React.ComponentProps<"div">, "style"> & {
  /** Where the page sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type PageHeaderProps = Omit<React.ComponentProps<"div">, "title" | "children" | "style"> & {
  /** The page's one h1. */
  title: React.ReactNode
  /** Controls that act on the whole page. */
  actions?: React.ReactNode
  /** Where the heading row sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type PageColumnsProps = Omit<React.ComponentProps<"div">, "style"> & {
  /** Where the columns sit in their layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Page Layout has. Everything else comes from the tokens. */
const local = {
  titleLeading: 1.25,
  /** A flush AppShell gives its content no padding and sets this, so the page brings the frame's own gutter. */
  inset: "var(--wlkr-page-layout-inset, 0px)",
  /** Above and below the page; it follows the frame's block gutter, which widens before the side one does. */
  insetBlock: "var(--wlkr-page-layout-inset-block, var(--wlkr-page-layout-inset, 0px))",
}

/* The layout is a size container, so its columns follow the width of the page, not of the window. Inside an AppShell
   narrower than 768px, the gaps tighten to 16px with the frame's, as shadcn's dashboard does (gap-4 md:gap-6). Container
   queries cannot read variables, so the widths are written out. */
const wideColumns = "@container wlkr-page-layout (min-width: 640px)"
const tightGutters = "@container wlkr-app-shell (max-width: 767px)"

const styles = stylex.create({
  root: {
    containerName: "wlkr-page-layout",
    containerType: "inline-size",
    boxSizing: "border-box",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    alignContent: "start",
    gap: { default: layout.gutter, [tightGutters]: layout.gutterSm },
    /** Stats inside the page take the page's gutter as their gap. */
    "--wlkr-page-layout-gap": { default: layout.gutter, [tightGutters]: layout.gutterSm },
    width: "100%",
    minWidth: 0,
    paddingBlock: local.insetBlock,
    paddingInline: local.inset,
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "start",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    rowGap: space[2],
    columnGap: space[3],
    minHeight: control.hMd,
  },
  title: {
    minWidth: 0,
    margin: 0,
    fontSize: text["2xl"],
    fontWeight: weight.semibold,
    lineHeight: local.titleLeading,
    overflowWrap: "anywhere",
  },
  actions: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: space[2], minWidth: 0, maxWidth: "100%" },
  /** The tracks start at zero, so a wide block can never push its column past its share. */
  columns: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [wideColumns]: "minmax(0, 2fr) minmax(0, 1fr)" },
    gap: { default: layout.gutter, [tightGutters]: layout.gutterSm },
    minWidth: 0,
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** The body of one page: its blocks stacked with the layout gutter, reflowing by the width it is given. */
export function PageLayout({ className, xstyle, children, ...props }: PageLayoutProps) {
  return <div {...props} {...withClass(stylex.props(styles.root, xstyle), className)}>{children}</div>
}

/** The page heading and the controls that act on the whole page. Use it inside a PageLayout. */
export function PageHeader({ title, actions, className, xstyle, ...props }: PageHeaderProps) {
  return <div {...props} {...withClass(stylex.props(styles.header, xstyle), className)}>
    <h1 {...stylex.props(styles.title)}>{title}</h1>
    {actions != null && <div {...stylex.props(styles.actions)}>{actions}</div>}
  </div>
}

/** A wide block beside a narrow one, stacked when the page is too narrow for both. Use it inside a PageLayout. */
export function PageColumns({ className, xstyle, ...props }: PageColumnsProps) {
  return <div {...props} {...withClass(stylex.props(styles.columns, xstyle), className)} />
}
