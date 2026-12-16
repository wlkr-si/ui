"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type PixelSkeletonProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "style"> & {
  /** `text` draws lines sized by the parent's font, `block` a rectangle, `circle` an avatar-sized dot. */
  variant?: "text" | "block" | "circle"
  /** Text lines, 1–12. The last of several is 60% wide. */
  lines?: number
  /** Number (px) or any CSS length. Text and block default to 100%, circle to 40px. */
  width?: number | string
  /** Number (px) or any CSS length. Block defaults to 120px, circle to its width. Ignored for text. */
  height?: number | string
  /** Pixel pitch in px, 2–12. */
  cell?: number
  /** `false` holds the texture still. */
  active?: boolean
  /** When set, a visually hidden status announces it, e.g. "Loading projects". */
  label?: string
  /** Where the skeleton sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** The sweep animates a number, which CSS only interpolates once the property is registered. StyleX writes
 *  @property only from a .stylex.ts file, so the registration happens here, once, in the browser. */
const PROGRESS = "--wlkr-pixel-skeleton-p"
if (typeof CSS !== "undefined" && typeof CSS.registerProperty === "function") {
  try {
    CSS.registerProperty({ name: PROGRESS, syntax: "<number>", inherits: false, initialValue: "0" })
  } catch {
    // Already registered by another copy of this module.
  }
}

/** Values only PixelSkeleton has. It is not a system component: its colours still read the shadcn theme names
 *  with fallbacks, and valid-styles reads a colour only from a string or template literal. */
const local = {
  /** The base fill: a 9% tint of the muted ink over the muted surface. */
  fill: "color-mix(in srgb, var(--muted-foreground, #696969) 9%, var(--muted, #f3f3f3))",
  ink: "var(--muted-foreground, #696969)",
  texture: 0.22,
  corner: "1px",
  /** A text line is a bar this tall, centred in one line-height. */
  bar: ".7em",
  lastLine: "60%",
  sweep: "2300ms",
  /** A 2×2 tile with the top-left and bottom-right pixels set: the resting checker, one cell a pixel. */
  checker: `url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'2'%20height%3D'2'%20shape-rendering%3D'crispEdges'%3E%3Crect%20x%3D'0'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'1'%20y%3D'1'%20width%3D'1'%20height%3D'1'%2F%3E%3C%2Fsvg%3E")`,
  /**
   * A 24×4 tile, one column per cell of the band. Each column fills the cells the checker leaves empty, in 4×4
   * ordered-dither order (Bayer thresholds 0, 8, 2, 10 / 12, 4, 14, 6 / 3, 11, 1, 9 / 15, 7, 13, 5), up to a
   * threshold that ramps 10, 12, 14, 16, 16, 14, 12, 10 in threes: 62%, 75%, 87%, then solid in the middle.
   */
  band: `url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'24'%20height%3D'4'%20shape-rendering%3D'crispEdges'%3E%3Crect%20x%3D'1'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'3'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'3'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'5'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'5'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'6'%20y%3D'3'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'7'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'7'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'8'%20y%3D'1'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'9'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'9'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'10'%20y%3D'1'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'10'%20y%3D'3'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'11'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'11'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'12'%20y%3D'1'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'12'%20y%3D'3'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'13'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'13'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'14'%20y%3D'1'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'14'%20y%3D'3'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'15'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'15'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'16'%20y%3D'1'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'17'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'17'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'19'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'19'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'21'%20y%3D'0'%20width%3D'1'%20height%3D'1'%2F%3E%3Crect%20x%3D'23'%20y%3D'2'%20width%3D'1'%20height%3D'1'%2F%3E%3C%2Fsvg%3E")`,
}

/** The band crosses in the first 70% of each pass and rests for the rest. StyleX's keyframe type leaves out custom
 *  properties, though the compiler writes them. */
// @ts-expect-error -- a custom property is a valid keyframe value
const sweep = stylex.keyframes({ "0%": { "--wlkr-pixel-skeleton-p": "0" }, "70%": { "--wlkr-pixel-skeleton-p": "1" }, "100%": { "--wlkr-pixel-skeleton-p": "1" } })

const styles = stylex.create({
  root: { position: "relative", display: "block", maxWidth: "100%" },
  circle: { display: "inline-block", flex: "none", verticalAlign: "middle" },
  /** The pitch is two cells (one checker tile); the band is 24 cells wide. */
  cell: (pitch: string, band: string) => ({ "--wlkr-pixel-skeleton-pitch": pitch, "--wlkr-pixel-skeleton-band": band }),
  width: (width: string) => ({ width }),
  height: (height: string) => ({ height }),
  visual: { display: "block", width: "100%", height: "100%" },
  row: { display: "flex", alignItems: "center", height: stylex.firstThatWorks("1lh", "1.5em") },
  shape: {
    position: "relative",
    display: "block",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    containerType: "inline-size",
    borderRadius: local.corner,
    backgroundColor: `${local.fill}`,
    "::before": {
      content: "''",
      position: "absolute",
      inset: 0,
      backgroundColor: `${local.ink}`,
      pointerEvents: "none",
      opacity: local.texture,
      maskImage: `${local.checker}`,
      maskSize: "var(--wlkr-pixel-skeleton-pitch) var(--wlkr-pixel-skeleton-pitch)",
    },
    "::after": {
      content: "''",
      position: "absolute",
      inset: 0,
      backgroundColor: `${local.ink}`,
      pointerEvents: "none",
      display: "none",
      opacity: local.texture,
      maskImage: `${local.band}`,
      maskRepeat: "repeat-y",
      maskSize: "var(--wlkr-pixel-skeleton-band) calc(var(--wlkr-pixel-skeleton-pitch) * 2)",
      /** Snapped down to whole pitches where CSS round() exists, so the band steps two cells at a time. */
      maskPosition: {
        default: "calc(var(--wlkr-pixel-skeleton-p) * (100cqw + var(--wlkr-pixel-skeleton-band)) - var(--wlkr-pixel-skeleton-band)) 0",
        "@supports (width: round(down, 5px, 2px))": "calc(round(down, var(--wlkr-pixel-skeleton-p) * (100cqw + var(--wlkr-pixel-skeleton-band)), var(--wlkr-pixel-skeleton-pitch)) - var(--wlkr-pixel-skeleton-band)) 0",
      },
      animationName: sweep,
      animationDuration: local.sweep,
      animationTimingFunction: "linear",
      animationIterationCount: "infinite",
    },
  },
  line: { height: local.bar },
  last: { width: local.lastLine },
  round: { borderRadius: "50%" },
  /** The band shows only while active, and never with reduced motion. */
  sweeping: { "::after": { display: { default: "block", [media.reducedMotion]: "none" } } },
  /** Off screen and in hidden tabs the band holds where it is. */
  paused: { "::after": { animationPlayState: "paused" } },
  /** Text lines start 90ms apart, so the band reads as one diagonal sweep. */
  delay: (delay: string) => ({ "::after": { animationDelay: delay } }),
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clip: "rect(0,0,0,0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}
const length = (input: unknown, fallback: string) => {
  if (typeof input === "number") return Number.isFinite(input) && input >= 0 ? `${input}px` : fallback
  return typeof input === "string" && input.trim() !== "" ? input.trim() : fallback
}

const subscribeVisibility = (notify: () => void) => {
  document.addEventListener("visibilitychange", notify)
  return () => document.removeEventListener("visibilitychange", notify)
}

/** A loading placeholder drawn in coarse pixels, with a denser band that sweeps across it in whole cells. */
export function PixelSkeleton({ variant = "text", lines = 3, width, height, cell = 4, active = true, label, className, xstyle, ...props }: PixelSkeletonProps) {
  const lineCount = Math.round(clamp(lines, 1, 12, 3))
  const pitch = Math.round(clamp(cell, 2, 12, 4))
  const root = React.useRef<HTMLDivElement>(null)
  const [inView, setInView] = React.useState(false)
  const visible = React.useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => true)

  React.useEffect(() => {
    const element = root.current
    if (!element || !active) return
    const observer = new IntersectionObserver(entries => setInView(entries.some(entry => entry.isIntersecting)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [active])

  const circle = variant === "circle"
  const shaped = variant === "block" || circle
  const boxWidth = length(width, circle ? "40px" : "100%")
  const boxHeight = shaped ? length(height, circle ? boxWidth : "120px") : null
  const announced = typeof label === "string" && label.trim() !== "" ? label.trim() : null
  const shape = [styles.shape, active && styles.sweeping, !(inView && visible) && styles.paused]

  const sx = stylex.props(
    styles.root,
    circle && styles.circle,
    styles.cell(`${pitch * 2}px`, `${pitch * 24}px`),
    styles.width(boxWidth),
    boxHeight !== null && styles.height(boxHeight),
    xstyle,
  )
  return (
    <div {...props} ref={root} data-variant={shaped ? variant : "text"} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      {announced && <span role="status" {...stylex.props(styles.sr)}>{announced}</span>}
      <span {...stylex.props(styles.visual)} aria-hidden="true">
        {shaped
          ? <span {...stylex.props(shape, circle && styles.round)} />
          : Array.from({ length: lineCount }, (_, index) => (
            <span key={index} {...stylex.props(styles.row)}>
              <span {...stylex.props(shape, styles.line, lineCount > 1 && index === lineCount - 1 && styles.last, styles.delay(`${index * 90}ms`))} />
            </span>
          ))}
      </span>
    </div>
  )
}
