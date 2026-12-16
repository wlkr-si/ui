import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, radius, space, text, weight } from "./tokens.stylex"

export type CardProps = Omit<React.ComponentProps<"div">, "style"> & {
  /** Sets the group on a flat tint of the page. Leave it off unless space alone cannot hold the group together. */
  tint?: boolean
  /** Where the card sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type CardHeaderProps = Omit<React.ComponentProps<"div">, "style">
export type CardTitleProps = Omit<React.ComponentProps<"h3">, "style"> & {
  /** The heading level that fits the page's outline. */
  as?: "h2" | "h3" | "h4"
}
export type CardToolsProps = Omit<React.ComponentProps<"div">, "style">
export type CardContentProps = Omit<React.ComponentProps<"div">, "style">
export type CardFooterProps = Omit<React.ComponentProps<"div">, "style">
export type CardCaptionProps = Omit<React.ComponentProps<"p">, "style">

/** Values only Card has. Everything else comes from the tokens. */
const local = {
  titleLeading: 1.4,
  textLeading: 1.5,
}

/** A card straight inside a SidePanel takes an inset, so the column's cards line up whether or not they are tinted.
 *  Decided in CSS, so it holds for cards an app hands the panel, in any framework. */
const inPanel = ":where([data-wlkr-side-panel] > *)"

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    // An app or page may set --wlkr-card-gap to space a card's blocks further apart or together.
    // space-4 between the header and each block, as shadcn's card (gap-4).
    gap: `var(--wlkr-card-gap, ${space[4]})`,
    padding: { default: null, [inPanel]: space[4] },
    color: color.contentPrimary,
    fontFamily: "inherit",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  /** By default a card draws nothing: its title, its spacing and the space around it are the group. */
  tint: {
    padding: { default: space[5], [inPanel]: space[4] },
    borderRadius: radius.xl,
    backgroundColor: color.surfaceRaised,
    // Windows high contrast keeps the tint's edge.
    outlineWidth: { default: null, ":focus-visible": focus.width, [media.forcedColors]: { default: control.border, ":focus-visible": focus.width } },
    outlineStyle: { default: null, ":focus-visible": "solid", [media.forcedColors]: "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing, [media.forcedColors]: { default: "CanvasText", ":focus-visible": color.focusRing } },
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    rowGap: space[2],
    columnGap: space[3],
  },
  title: {
    display: "flex",
    alignItems: "center",
    flex: "auto",
    gap: space[2],
    minWidth: 0,
    margin: 0,
    fontSize: text.lg,
    fontWeight: weight.semibold,
    lineHeight: local.titleLeading,
    overflowWrap: "anywhere",
  },
  tools: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: space["1_5"],
    minWidth: 0,
    maxWidth: "100%",
    marginInlineStart: "auto",
    // A ghost button's padding is invisible at rest, so its words line up with the card's edge.
    marginInlineEnd: { default: null, ":has(> [data-variant=ghost]:last-child)": `calc(-1 * ${control.pxSm})` },
  },
  content: {
    position: "relative",
    minWidth: 0,
    fontSize: text.md,
    lineHeight: local.textLeading,
    overflowWrap: "anywhere",
  },
  caption: {
    marginInline: 0,
    marginBlockEnd: 0,
    // A caption straight after the header belongs to the title, so it sits closer than the card's other blocks.
    marginBlockStart: { default: 0, ":where([data-wlkr-card-header] + *)": `calc(${space[1]} - var(--wlkr-card-gap, ${space[4]}))` },
    color: color.contentSecondary,
    fontSize: text.md,
    lineHeight: local.textLeading,
    overflowWrap: "anywhere",
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A group of related content under an optional heading. It draws nothing unless tinted. */
export function Card({ tint, className, xstyle, children, ...props }: CardProps) {
  // data-wlkr-card lets what sits inside, such as Checklist, line up with the card's edge.
  return <div {...props} {...withClass(stylex.props(styles.root, tint && styles.tint, xstyle), className)} data-wlkr-card="">{children}</div>
}
export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div {...props} {...withClass(stylex.props(styles.header), className)} data-wlkr-card-header="" />
}
export function CardTitle({ as: Heading = "h3", className, ...props }: CardTitleProps) {
  return <Heading {...props} {...withClass(stylex.props(styles.title), className)} />
}
export function CardTools({ className, ...props }: CardToolsProps) {
  return <div {...props} {...withClass(stylex.props(styles.tools), className)} />
}
export function CardContent({ className, ...props }: CardContentProps) {
  return <div {...props} {...withClass(stylex.props(styles.content), className)} />
}
export function CardFooter({ className, ...props }: CardFooterProps) {
  return <div {...props} className={className} />
}
export function CardCaption({ className, ...props }: CardCaptionProps) {
  return <p {...props} {...withClass(stylex.props(styles.caption), className)} />
}
