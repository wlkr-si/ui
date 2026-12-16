import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, radius, space, text, weight } from "./tokens.stylex"

export type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger"
type BadgeContent =
  | { variant?: "status"; children: React.ReactNode }
  | { variant: "count"; children: number }
  | { variant: "dot"; children?: never }

export type BadgeProps = Omit<React.ComponentProps<"span">, "children" | "role" | "style"> & BadgeContent & {
  tone?: BadgeTone
  /** Where the badge sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    position: "relative",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: "center",
    minBlockSize: space[5],
    paddingInline: space[2],
    borderRadius: radius.full,
    backgroundColor: color.fillSecondary,
    color: color.contentSecondary,
    fontFamily: "inherit",
    // The token lint reads only dotted token names, so the bracketed 2xs step sits in a default-only condition.
    fontSize: { default: text["2xs"] },
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    verticalAlign: "middle",
  },
  neutral: {},
  brand: { backgroundColor: color.brand, color: color.brandInk },
  success: { backgroundColor: `color-mix(in srgb, ${color.success} 12%, transparent)`, color: color.success },
  warning: { backgroundColor: `color-mix(in srgb, ${color.warning} 12%, transparent)`, color: color.warning },
  danger: { backgroundColor: color.dangerSubtle, color: color.danger },

  count: { minInlineSize: space[5], paddingInline: space[1], fontVariantNumeric: "tabular-nums" },
  dot: { minBlockSize: 0, blockSize: space[2], inlineSize: space[2], paddingInline: 0 },
  dotNeutral: { backgroundColor: color.contentTertiary },
  dotBrand: { backgroundColor: color.brand },
  dotSuccess: { backgroundColor: color.success },
  dotWarning: { backgroundColor: color.warning },
  dotDanger: { backgroundColor: color.danger },

  /** The full count, read by screen readers when the badge shows 999+. */
  hidden: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

const dotStyle = { neutral: styles.dotNeutral, brand: styles.dotBrand, success: styles.dotSuccess, warning: styles.dotWarning, danger: styles.dotDanger } as const

const countFormat = new Intl.NumberFormat("en")

/** A short status, a count beside a label or a dot for an unread item, in five semantic tones. */
export function Badge({ variant = "status", tone = "neutral", className, xstyle, children, ...props }: BadgeProps) {
  const dot = variant === "dot"
  const named = Boolean(props["aria-label"] || props["aria-labelledby"])
  const count = variant === "count" && typeof children === "number" ? children : undefined
  const formatted = count === undefined ? undefined : countFormat.format(count)
  const sx = stylex.props(
    styles.root,
    styles[tone],
    variant === "count" && styles.count,
    dot && styles.dot,
    dot && dotStyle[tone],
    xstyle,
  )
  return <span
    {...props}
    {...sx}
    className={className ? `${sx.className ?? ""} ${className}` : sx.className}
    data-variant={variant}
    data-tone={tone}
    role={dot && named ? "img" : undefined}
    aria-hidden={dot && !named ? true : props["aria-hidden"]}
  >{count !== undefined && count > 999 ? <>
    <span dir="ltr" aria-hidden="true">999+</span>
    <span {...stylex.props(styles.hidden)}>{formatted}</span>
  </> : formatted ?? children}</span>
}
