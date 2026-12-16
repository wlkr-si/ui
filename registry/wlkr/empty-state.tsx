import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, radius, shadow, space, text, weight } from "./tokens.stylex"

export type EmptyStateSize = "sm" | "default"
export type EmptyStateProps = Omit<React.ComponentProps<"div">, "title" | "style"> & {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  actions?: React.ReactNode
  size?: EmptyStateSize
  bordered?: boolean
  titleAs?: "h2" | "h3" | "h4" | "h5" | "h6" | "p"
  /** Where the empty state sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Empty State has. Everything else comes from the tokens. */
const local = {
  /** The longest line of text before it wraps. */
  measure: "44ch",
  /** Each dot of the grid behind the tile. */
  dot: "1px",
  /** How far from the centre the grid starts to fade. */
  fade: "30%",
  titleLeading: 1.3,
  titleTracking: "-.01em",
  textLeading: 1.5,
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    inlineSize: "100%",
    minInlineSize: 0,
    paddingInline: space[6],
    color: color.contentPrimary,
    fontFamily: "inherit",
    textAlign: "center",
  },
  rootMd: { gap: space[4], paddingBlock: space[12] },
  rootSm: { gap: space[4], paddingBlock: space[8] },
  bordered: {
    borderWidth: control.border,
    borderStyle: "dashed",
    borderColor: color.borderDefault,
    borderRadius: radius.xl,
  },

  mark: {
    position: "relative",
    isolation: "isolate",
    display: "grid",
    placeItems: "center",
    flex: "none",
    // A dotted grid behind the tile, faded out towards its edge so it reads as a ring.
    "::before": {
      content: "''",
      position: "absolute",
      zIndex: -1,
      backgroundImage: `radial-gradient(circle, ${color.borderStrong} ${local.dot}, transparent ${local.dot})`,
      backgroundSize: `${space[3]} ${space[3]}`,
      backgroundPosition: "center",
      maskImage: `radial-gradient(closest-side, ${color.contentPrimary} ${local.fade}, transparent)`,
      pointerEvents: "none",
    },
  },
  markMd: { "::before": { inset: `calc(${space[8]} * -1)` } },
  markSm: { "::before": { inset: `calc(${space[6]} * -1)` } },

  tile: {
    display: "grid",
    placeItems: "center",
    backgroundColor: color.surfaceRaised,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    borderRadius: radius.lg,
    boxShadow: shadow.raised,
    color: color.contentSecondary,
  },
  tileMd: { "--wlkr-icon-size": space[5], inlineSize: space[12], blockSize: space[12] },
  tileSm: { "--wlkr-icon-size": space[4], inlineSize: space[10], blockSize: space[10] },

  text: {
    display: "grid",
    gap: space[2],
    maxInlineSize: local.measure,
    minInlineSize: 0,
    overflowWrap: "anywhere",
  },
  title: {
    margin: 0,
    color: color.contentPrimary,
    fontWeight: weight.medium,
    lineHeight: local.titleLeading,
    letterSpacing: local.titleTracking,
    textWrap: "balance",
  },
  titleMd: { fontSize: text.xl },
  titleSm: { fontSize: text.lg },
  description: {
    margin: 0,
    color: color.contentSecondary,
    lineHeight: local.textLeading,
    textWrap: "pretty",
  },
  copyMd: { fontSize: text.md },
  copySm: { fontSize: text.md },
  actions: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: space[2] },
  extra: { color: color.contentTertiary, lineHeight: local.textLeading },
})

const sizes = {
  default: { root: styles.rootMd, mark: styles.markMd, tile: styles.tileMd, title: styles.titleMd, copy: styles.copyMd },
  sm: { root: styles.rootSm, mark: styles.markSm, tile: styles.tileSm, title: styles.titleSm, copy: styles.copySm },
} as const

/** A centred empty state: an icon tile on a dotted grid, a title, a description and the actions that fill it. */
export function EmptyState({ title, description, icon, actions, size = "default", bordered, titleAs: Title = "h3", className, xstyle, children, ...props }: EmptyStateProps) {
  const step = sizes[size] ?? sizes.default
  const sx = stylex.props(styles.root, step.root, bordered && styles.bordered, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      {icon != null && (
        <div {...stylex.props(styles.mark, step.mark)} aria-hidden="true">
          <span {...stylex.props(styles.tile, step.tile)} data-wlkr-icons="">{icon}</span>
        </div>
      )}
      <div {...stylex.props(styles.text)}>
        <Title {...stylex.props(styles.title, step.title)}>{title}</Title>
        {description != null && <p {...stylex.props(styles.description, step.copy)}>{description}</p>}
      </div>
      {actions != null && <div {...stylex.props(styles.actions)}>{actions}</div>}
      {children != null && <div {...stylex.props(styles.extra, step.copy)}>{children}</div>}
    </div>
  )
}
