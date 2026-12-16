"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, text, weight } from "./tokens.stylex"

export type PixelButtonProps = Omit<React.ComponentPropsWithoutRef<"button">, "style"> & {
  variant?: "solid" | "outline" | "brand"
  size?: "sm" | "md" | "lg"
  /** Shows a three-pixel marching indicator, sets aria-busy and ignores clicks. */
  loading?: boolean
  /** Where the button sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const COLS = 16
const ROWS = 4
const STEP = 14
/** 4x4 Bayer matrix: the ordered-dither threshold for each pixel. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

const SPAN = COLS + 3
const PIXELS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const row = Math.floor(i / COLS)
  const col = i % COLS
  const t = col + (BAYER[(row % 4) * 4 + (col % 4)] / 16) * 3
  return { key: i, d: Math.round(t * STEP), r: Math.round((SPAN - t) * STEP) }
})

/** Effects only PixelButton has. Everything else comes from the tokens. */
const local = {
  hSm: "32px",
  hMd: "40px",
  hLg: "48px",
  padSm: "12px",
  padMd: "16px",
  padLg: "22px",
  gapSm: "6px",
  gapMd: "8px",
  gapLg: "10px",
  textLg: "15px",
  /** The label changes colour about halfway through the sweep: SPAN × STEP × .45 on the way out, × .5 on the way in. */
  turnOut: "120ms",
  turnIn: "133ms",
  nudge: "translateY(1px)",
  faded: 0.45,
  dot: "4px",
  dotLg: "5px",
  dotGap: "3px",
  dotDim: 0.25,
  march: "600ms",
  marchSecond: "200ms",
  marchThird: "400ms",
  hidden: "1px",
}

/** Each loading pixel is lit for a third of the cycle. */
const march = stylex.keyframes({ "0%, 33.2%": { opacity: 1 }, "33.3%, 100%": { opacity: local.dotDim } })

const styles = stylex.create({
  root: {
    position: "relative",
    isolation: "isolate",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    maxWidth: "100%",
    paddingBlock: 0,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: 0,
    font: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    color: "var(--wlkr-pixel-button-fg)",
    cursor: { default: "pointer", ":disabled": "not-allowed" },
    opacity: { default: null, ":disabled": local.faded },
    overflow: "hidden",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    transitionProperty: "color",
    transitionDuration: "0s",
    transitionTimingFunction: "linear",
    transitionDelay: { default: local.turnOut, [media.reducedMotion]: "0s" },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.brand },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  sm: { height: local.hSm, paddingInline: local.padSm, fontSize: text.sm, gap: local.gapSm },
  md: { height: local.hMd, paddingInline: local.padMd, fontSize: text.md, gap: local.gapMd },
  lg: { height: local.hLg, paddingInline: local.padLg, fontSize: local.textLg, gap: local.gapLg },

  /** Each variant sets its label colour at rest (fg) and under the pixels (on), and the pixels' own colour (px). */
  solid: {
    backgroundColor: color.contentPrimary,
    "--wlkr-pixel-button-fg": color.surfacePage,
    "--wlkr-pixel-button-on": color.brandInk,
    "--wlkr-pixel-button-px": color.brand,
  },
  outline: {
    backgroundColor: "transparent",
    borderColor: color.borderDefault,
    "--wlkr-pixel-button-fg": color.contentPrimary,
    "--wlkr-pixel-button-on": color.surfacePage,
    "--wlkr-pixel-button-px": color.contentPrimary,
  },
  brand: {
    backgroundColor: color.brand,
    "--wlkr-pixel-button-fg": color.brandInk,
    "--wlkr-pixel-button-on": color.surfacePage,
    "--wlkr-pixel-button-px": color.contentPrimary,
  },

  /** Hover and keyboard focus sweep the pixels in; pressing fills them at once and nudges the button down. Not while disabled or loading. */
  live: {
    color: {
      default: "var(--wlkr-pixel-button-fg)",
      ":hover": "var(--wlkr-pixel-button-on)",
      ":focus-visible": "var(--wlkr-pixel-button-on)",
      ":active": "var(--wlkr-pixel-button-on)",
    },
    transitionDelay: { default: local.turnOut, ":hover": local.turnIn, ":focus-visible": local.turnIn, ":active": "0s", [media.reducedMotion]: "0s" },
    // valid-styles reads a transform only from a string or template literal.
    transform: { default: null, ":active": { default: `${local.nudge}`, [media.reducedMotion]: "none" } },
  },
  loading: { cursor: "progress" },

  grid: {
    position: "absolute",
    inset: 0,
    zIndex: -1,
    display: "grid",
    gridTemplateColumns: `repeat(${COLS}, 1fr)`,
    gridTemplateRows: `repeat(${ROWS}, 1fr)`,
    pointerEvents: "none",
  },
  /** Each pixel waits its own time before it snaps on (in) or off (out); reduced motion snaps them all at once. */
  pixel: {
    backgroundColor: "var(--wlkr-pixel-button-px)",
    opacity: 0,
    transitionProperty: "opacity",
    transitionDuration: "0s",
    transitionTimingFunction: "linear",
    transitionDelay: { default: "var(--wlkr-pixel-button-out)", [media.reducedMotion]: "0s" },
  },
  pixelLive: {
    opacity: {
      default: 0,
      [stylex.when.ancestor(":hover")]: 1,
      [stylex.when.ancestor(":focus-visible")]: 1,
      [stylex.when.ancestor(":active")]: 1,
    },
    transitionDelay: {
      default: "var(--wlkr-pixel-button-out)",
      [stylex.when.ancestor(":hover")]: "var(--wlkr-pixel-button-in)",
      [stylex.when.ancestor(":focus-visible")]: "var(--wlkr-pixel-button-in)",
      [stylex.when.ancestor(":active")]: "0s",
      [media.reducedMotion]: "0s",
    },
  },
  pixelAt: (sweepIn: string, sweepOut: string) => ({ "--wlkr-pixel-button-in": sweepIn, "--wlkr-pixel-button-out": sweepOut }),

  label: { display: "inline-flex", alignItems: "center", gap: "inherit", minWidth: 0 },
  hidden: { visibility: "hidden" },
  load: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: local.dotGap,
  },
  dot: {
    display: "block",
    width: local.dot,
    height: local.dot,
    backgroundColor: "currentColor",
    opacity: { default: local.dotDim, [media.reducedMotion]: 1 },
    animationName: { default: march, [media.reducedMotion]: "none" },
    animationDuration: local.march,
    animationTimingFunction: "steps(1, end)",
    animationIterationCount: "infinite",
  },
  dotLg: { width: local.dotLg, height: local.dotLg },
  dotSecond: { animationDelay: local.marchSecond },
  dotThird: { animationDelay: local.marchThird },
  sr: {
    position: "absolute",
    width: local.hidden,
    height: local.hidden,
    margin: `calc(${local.hidden} * -1)`,
    padding: 0,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
  },
})

const sizeStyle = { sm: styles.sm, md: styles.md, lg: styles.lg } as const

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A flat button whose fill sweeps in as an ordered-dither grid of square pixels. */
export const PixelButton = React.forwardRef<HTMLButtonElement, PixelButtonProps>(function PixelButton(
  { variant = "solid", size = "md", loading = false, type = "button", className, xstyle, children, onClick, ...props },
  ref,
) {
  const look = variant === "outline" || variant === "brand" ? variant : "solid"
  const step = size === "sm" || size === "lg" ? size : "md"
  const live = !props.disabled && !loading
  const handleClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (loading) {
        event.preventDefault()
        return
      }
      onClick?.(event)
    },
    [loading, onClick],
  )
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      {...withClass(stylex.props(stylex.defaultMarker(), styles.root, sizeStyle[step], styles[look], live && styles.live, loading && styles.loading, xstyle), className)}
      aria-busy={loading || undefined}
      onClick={handleClick}
    >
      <span {...stylex.props(styles.grid)} aria-hidden="true">
        {PIXELS.map(p => (
          <span key={p.key} {...stylex.props(styles.pixel, live && styles.pixelLive, styles.pixelAt(`${p.d}ms`, `${p.r}ms`))} />
        ))}
      </span>
      <span {...stylex.props(styles.label, loading && styles.hidden)}>{children}</span>
      {loading && (
        <span {...stylex.props(styles.load)}>
          <i aria-hidden="true" {...stylex.props(styles.dot, step === "lg" && styles.dotLg)} />
          <i aria-hidden="true" {...stylex.props(styles.dot, step === "lg" && styles.dotLg, styles.dotSecond)} />
          <i aria-hidden="true" {...stylex.props(styles.dot, step === "lg" && styles.dotLg, styles.dotThird)} />
          <span {...stylex.props(styles.sr)}>Loading</span>
        </span>
      )}
    </button>
  )
})
