"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type IndexRowProps = Omit<React.ComponentProps<"a">, "title" | "children" | "style"> & {
  number: number | string
  title: string
  description?: string
  children?: React.ReactNode
  /** Where the row sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only IndexRow has. It keeps its own fallbacks, so it renders without the WLKR theme. Its colours are written
 *  in place in the styles: muted text is var(--muted-foreground, #696969) and the focus ring var(--ring, currentColor). */
const local = {
  gap: "28px",
  /** Phones, under 620px, get a tighter row and a smaller title. */
  gapNarrow: "18px",
  minHeight: "80px",
  padding: "20px",
  numberSize: "12px",
  titleSize: "24px",
  titleSizeNarrow: "21px",
  titleTracking: "-.8px",
  descriptionGap: "7px",
  descriptionSize: "14px",
  metaGap: "16px",
  metaGapNarrow: "8px",
  ring: "2px",
  ringGap: "6px",
  /** One roll through two full turns of the strip, each digit a little after the one before. */
  roll: "750ms",
  rollEase: "cubic-bezier(.22,.7,.2,1)",
  fade: "130ms",
}

const roll = stylex.keyframes({
  from: { transform: "translateY(calc(var(--wlkr-index-row-digit) * -1em))" },
  to: { transform: "translateY(calc(var(--wlkr-index-row-digit) * -1em - 20em))" },
})

const styles = stylex.create({
  root: {
    display: "grid",
    gridTemplateColumns: "3ch minmax(0, 1fr) auto",
    alignItems: "center",
    gap: { default: local.gap, "@media (max-width: 620px)": local.gapNarrow },
    minHeight: local.minHeight,
    paddingBlock: local.padding,
    paddingInline: 0,
    color: "inherit",
    textDecoration: "none",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--ring, currentColor)" },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  number: {
    display: "inline-flex",
    width: "3ch",
    fontSize: local.numberSize,
    lineHeight: "1em",
    fontVariantNumeric: "tabular-nums",
    color: "var(--muted-foreground, #696969)",
  },
  wheel: { display: "block", width: "1ch", height: "1em", overflow: "hidden" },
  strip: {
    display: "block",
    transform: "translateY(calc(var(--wlkr-index-row-digit) * -1em))",
    animationName: { default: null, [stylex.when.ancestor(":hover")]: roll, [stylex.when.ancestor(":focus-visible")]: roll, [media.reducedMotion]: "none" },
    animationDuration: { default: null, [stylex.when.ancestor(":hover")]: local.roll, [stylex.when.ancestor(":focus-visible")]: local.roll },
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    animationTimingFunction: { default: null, [stylex.when.ancestor(":hover")]: local.rollEase, [stylex.when.ancestor(":focus-visible")]: local.rollEase },
    animationDelay: { default: null, [stylex.when.ancestor(":hover")]: "var(--wlkr-index-row-delay)", [stylex.when.ancestor(":focus-visible")]: "var(--wlkr-index-row-delay)" },
  },
  /** Which digit the strip rests on, and how long it waits before rolling. */
  place: (digit: string, delay: string) => ({ "--wlkr-index-row-digit": digit, "--wlkr-index-row-delay": delay }),
  digit: { display: "block", height: "1em", lineHeight: "1em" },
  title: {
    display: "block",
    fontSize: { default: local.titleSize, "@media (max-width: 620px)": local.titleSizeNarrow },
    lineHeight: 1.2,
    fontWeight: 500,
    letterSpacing: local.titleTracking,
    color: { default: null, [stylex.when.ancestor(":hover")]: "var(--muted-foreground, #696969)", [stylex.when.ancestor(":focus-visible")]: "var(--muted-foreground, #696969)" },
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    transitionTimingFunction: "ease",
  },
  description: {
    display: "block",
    marginTop: local.descriptionGap,
    fontSize: local.descriptionSize,
    lineHeight: 1.6,
    color: "var(--muted-foreground, #696969)",
  },
  meta: {
    display: "flex",
    alignItems: "center",
    gap: { default: local.metaGap, "@media (max-width: 620px)": local.metaGapNarrow },
    color: "var(--muted-foreground, #696969)",
    fontSize: local.numberSize,
  },
  srOnly: {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

const positions = Array.from({ length: 30 }, (_, position) => position % 10)

/** A borderless index link whose three digits roll on hover and focus, then settle where they belong. */
export function IndexRow({ number, title, description, href, children, className, xstyle, ...props }: IndexRowProps) {
  const digits = String(typeof number === "number" && Number.isFinite(number) ? Math.max(0, Math.min(999, Math.floor(number))) : number).replace(/\D/g, "").slice(-3).padStart(3, "0")
  const sx = stylex.props(stylex.defaultMarker(), styles.root, xstyle)
  return (
    <a {...props} href={href} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <span {...stylex.props(styles.srOnly)}>{digits} </span>
      <span {...stylex.props(styles.number)} aria-hidden="true">
        {[...digits].map((digit, index) => (
          <span {...stylex.props(styles.wheel)} key={index}>
            <span {...stylex.props(styles.strip, styles.place(digit, `${index * 45}ms`))}>
              {positions.map((value, position) => <span {...stylex.props(styles.digit)} key={position}>{value}</span>)}
            </span>
          </span>
        ))}
      </span>
      <span>
        <span {...stylex.props(styles.title)}>{title}</span>
        {description && <span {...stylex.props(styles.description)}>{description}</span>}
      </span>
      <span {...stylex.props(styles.meta)}>{children}</span>
    </a>
  )
}
