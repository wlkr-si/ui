"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { HoverCard } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { color, focus, media, space, text } from "./tokens.stylex"

export type TextLinkPreview = { title: string; description?: string; image?: string; imageAlt?: string }

export type TextLinkProps = Omit<React.ComponentProps<"a">, "style"> & {
  preview?: TextLinkPreview
  /** Where the link sits in its layout: margins, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only TextLink has. Everything else comes from the tokens. */
const local = {
  ring: "5px",
  fade: "130ms",
  card: "280px",
  /** The card keeps 16px clear of each screen edge. */
  room: "calc(100vw - 32px)",
  leading: 1.65,
  titleSize: "16px",
  titleWeight: 550,
  titleTracking: "-.3px",
  copyGap: "6px",
  layer: 50,
  origin: "var(--radix-hover-card-content-transform-origin)",
  /** The card eases in from 95% and 8px toward its link, and out to 95%. */
  nudge: "var(--wlkr-text-link-x), var(--wlkr-text-link-y)",
  shift: "8px",
  scale: ".95",
  motion: "150ms",
}

const enter = stylex.keyframes({ from: { opacity: 0, transform: `translate3d(${local.nudge}, 0) scale3d(${local.scale}, ${local.scale}, ${local.scale})` } })
const leave = stylex.keyframes({ to: { opacity: 0, transform: `scale3d(${local.scale}, ${local.scale}, ${local.scale})` } })

const styles = stylex.create({
  link: {
    color: "inherit",
    textDecorationLine: "underline",
    textDecorationColor: { default: color.contentSecondary, ":hover": "currentColor" },
    textUnderlineOffset: space[1],
    transitionProperty: { default: "text-decoration-color", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    transitionTimingFunction: "ease",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ring },
  },
  card: {
    boxSizing: "border-box",
    zIndex: local.layer,
    width: local.card,
    maxWidth: local.room,
    /** shadcn's hover card: 16px inside (p-4). */
    padding: space[4],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    boxShadow: "none",
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    fontSize: text.md,
    lineHeight: local.leading,
    // Hidden, except where forced colours need a frame to see the card by.
    outlineWidth: { default: null, [media.forcedColors]: "2px" },
    outlineStyle: { default: "none", [media.forcedColors]: "solid" },
    outlineColor: { default: null, [media.forcedColors]: "transparent" },
    outlineOffset: { default: null, [media.forcedColors]: "2px" },
    transformOrigin: local.origin,
    // Radix sets data-side after it flips the card for room, so the side is read from the attribute.
    "--wlkr-text-link-x": { default: "0px", ":is([data-side=left])": local.shift, ":is([data-side=right])": `calc(-1 * ${local.shift})` },
    "--wlkr-text-link-y": { default: "0px", ":is([data-side=top])": local.shift, ":is([data-side=bottom])": `calc(-1 * ${local.shift})` },
    animationName: { default: null, ":is([data-state=open])": enter, ":is([data-state=closed])": leave, [media.reducedMotion]: "none" },
    animationDuration: local.motion,
    animationTimingFunction: "ease",
  },
  image: { display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", marginBottom: space[3] },
  // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a weight from local
  title: { fontSize: local.titleSize, fontWeight: local.titleWeight, letterSpacing: local.titleTracking },
  copy: { marginTop: local.copyGap, color: color.contentSecondary },
})

/** Optional nonessential preview opens on hover and keyboard focus. The anchor always navigates normally. */
export function TextLink({ preview, children, className, xstyle, onFocus, onBlur, onKeyDown, ...props }: TextLinkProps) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  const sx = stylex.props(styles.link, xstyle)
  const link = <a {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} aria-describedby={open && preview ? id : props["aria-describedby"]} onFocus={event => { onFocus?.(event); if (!event.defaultPrevented) setOpen(true) }} onBlur={event => { onBlur?.(event); setOpen(false) }} onKeyDown={event => { onKeyDown?.(event); if (event.key === "Escape") setOpen(false) }}>{children}</a>
  if (!preview) return link
  return <HoverCard.Root open={open} onOpenChange={setOpen} openDelay={180} closeDelay={100}>
    <HoverCard.Trigger asChild>{link}</HoverCard.Trigger>
    <HoverCard.Portal>
      <HoverCard.Content id={id} {...stylex.props(styles.card)} sideOffset={12} align="start">
        {preview.image && <img {...stylex.props(styles.image)} src={preview.image} alt={preview.imageAlt ?? ""} loading="lazy" />}
        <p {...stylex.props(styles.title)}>{preview.title}</p>
        {preview.description && <p {...stylex.props(styles.copy)}>{preview.description}</p>}
      </HoverCard.Content>
    </HoverCard.Portal>
  </HoverCard.Root>
}
