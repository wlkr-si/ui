"use client"

import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, media, radius, shadow, space, text, weight } from "./tokens.stylex"

export type SpotlightCardTone = "brand" | "neutral"
export type SpotlightCardProps = Omit<React.ComponentProps<"div">, "style"> & {
  tone?: SpotlightCardTone
  /** Where the card sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type SpotlightCardTitleProps = Omit<React.ComponentProps<"h3">, "style"> & {
  /** Where the title sits in the card: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type SpotlightCardDescriptionProps = Omit<React.ComponentProps<"p">, "style"> & {
  /** Where the description sits in the card: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only SpotlightCard has. Everything else comes from the tokens. */
const local = {
  /** How far the light reaches from the pointer. */
  reach: "20rem",
  titleLeading: 1.3,
  textLeading: 1.5,
}

const styles = stylex.create({
  root: {
    "--wlkr-spotlight-card-x": "50%",
    "--wlkr-spotlight-card-y": "50%",
    boxSizing: "border-box",
    position: "relative",
    isolation: "isolate",
    display: "grid",
    alignContent: "start",
    gap: space[2],
    minWidth: 0,
    padding: space[5],
    color: color.contentPrimary,
    backgroundColor: color.surfaceRaised,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: radius.xl,
    boxShadow: shadow.raised,
    fontFamily: "inherit",
    // The ring: the light masked down to the hairline around the card, so only the border lights up.
    "::before": {
      content: "''",
      position: "absolute",
      inset: `calc(${control.border} * -1)`,
      padding: control.border,
      display: { default: null, [media.reducedMotion]: "none" },
      borderRadius: "inherit",
      pointerEvents: "none",
      // Both layers show only while a fine pointer hovers the card.
      opacity: { default: 0, [media.hover]: { default: 0, ":hover": 1 } },
      transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
      transitionDuration: { default: duration.slow, [media.hover]: { default: duration.slow, ":hover": duration.base } },
      transitionTimingFunction: ease.out,
      backgroundImage: `radial-gradient(circle ${local.reach} at var(--wlkr-spotlight-card-x) var(--wlkr-spotlight-card-y), var(--wlkr-spotlight-card-glow), transparent)`,
      maskImage: `linear-gradient(${color.contentPrimary} 0 0), linear-gradient(${color.contentPrimary} 0 0)`,
      // eslint-disable-next-line @stylexjs/valid-styles -- one value per mask layer: valid CSS the rule's list does not cover
      maskOrigin: "content-box, border-box",
      maskClip: "content-box, border-box",
      maskComposite: "exclude",
    },
    // The wash, under the content.
    "::after": {
      content: "''",
      position: "absolute",
      inset: 0,
      zIndex: -1,
      display: { default: null, [media.reducedMotion]: "none" },
      borderRadius: "inherit",
      pointerEvents: "none",
      // Both layers show only while a fine pointer hovers the card.
      opacity: { default: 0, [media.hover]: { default: 0, ":hover": 1 } },
      transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
      transitionDuration: { default: duration.slow, [media.hover]: { default: duration.slow, ":hover": duration.base } },
      transitionTimingFunction: ease.out,
      backgroundImage: `radial-gradient(circle ${local.reach} at var(--wlkr-spotlight-card-x) var(--wlkr-spotlight-card-y), ${color.fillHover}, transparent)`,
    },
  },
  brand: { "--wlkr-spotlight-card-glow": color.brand },
  neutral: { "--wlkr-spotlight-card-glow": color.contentSecondary },
  title: {
    margin: 0,
    color: color.contentPrimary,
    fontSize: text.lg,
    fontWeight: weight.semibold,
    lineHeight: local.titleLeading,
    overflowWrap: "anywhere",
  },
  description: {
    margin: 0,
    color: color.contentSecondary,
    fontSize: text.md,
    lineHeight: local.textLeading,
    overflowWrap: "anywhere",
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A raised card whose border and a soft wash follow the pointer. */
export function SpotlightCard({ tone = "brand", className, xstyle, onPointerMove, ...props }: SpotlightCardProps) {
  // The light's centre is written straight to the card's own properties, so moving the pointer never re-renders React.
  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event)
    if (event.pointerType === "touch") return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty("--wlkr-spotlight-card-x", `${event.clientX - rect.left}px`)
    card.style.setProperty("--wlkr-spotlight-card-y", `${event.clientY - rect.top}px`)
  }

  return <div {...props} {...withClass(stylex.props(styles.root, styles[tone], xstyle), className)} data-tone={tone} onPointerMove={handlePointerMove} />
}

export function SpotlightCardTitle({ className, xstyle, ...props }: SpotlightCardTitleProps) {
  return <h3 {...props} {...withClass(stylex.props(styles.title, xstyle), className)} />
}

export function SpotlightCardDescription({ className, xstyle, ...props }: SpotlightCardDescriptionProps) {
  return <p {...props} {...withClass(stylex.props(styles.description, xstyle), className)} />
}
