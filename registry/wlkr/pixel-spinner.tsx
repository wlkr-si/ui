"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

type Variant = "orbit" | "snake" | "scan" | "dither" | "pulse" | "bar"

export type PixelSpinnerProps = Omit<React.ComponentPropsWithoutRef<"span">, "children" | "style"> & {
  variant?: Variant
  /** Any CSS length. Defaults to 1em so it sits inline with text. */
  size?: string
  /** One full cycle, in milliseconds. */
  speed?: number
  /** Paint the lead pixel in WLKR green. */
  accent?: boolean
  /** Visually hidden text read by assistive technology. */
  label?: string
  /** Where the spinner sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Row-major phase for each of the nine cells; -1 stays dim. `steps` is the cycle length in phases. */
const GRIDS: Record<Exclude<Variant, "bar">, { steps: number; phases: number[] }> = {
  orbit: { steps: 8, phases: [0, 1, 2, 7, -1, 3, 6, 5, 4] },
  snake: { steps: 8, phases: [0, 1, 2, 7, -1, 3, 6, 5, 4] },
  scan: { steps: 3, phases: [0, 0, 0, 1, 1, 1, 2, 2, 2] },
  dither: { steps: 9, phases: [0, 7, 3, 6, 5, 2, 4, 1, 8] },
  pulse: { steps: 4, phases: [2, 1, 2, 1, 0, 1, 2, 1, 2] },
}

const VARIANTS: Variant[] = ["orbit", "snake", "scan", "dither", "pulse", "bar"]

/** Values only PixelSpinner has. It is not a system component: its colours still read the shadcn theme names
 *  with fallbacks, and valid-styles reads a colour only from a string or template literal. */
const local = {
  ink: "var(--foreground, currentColor)",
  brand: "var(--brand, #33f282)",
  /** The lead pixel: ink, or brand green with `accent`. Set on the root so the keyframes can read it. */
  lead: "var(--wlkr-pixel-spinner-lead)",
  size: "var(--wlkr-pixel-spinner-size)",
  cycle: "var(--wlkr-pixel-spinner-t)",
  /** An unlit pixel. */
  off: 0.14,
  /** Sits the square on the text's baseline; the bar sits a little higher, near the x-height. */
  baseline: "-.125em",
  barBaseline: ".2em",
}

/** Each cell lights at the start of its phase and dims in steps, so the pattern moves pixel by pixel. */
const orbit = stylex.keyframes({
  "0%": { opacity: 1, backgroundColor: local.lead },
  "12.5%": { opacity: 0.6, backgroundColor: local.ink },
  "25%": { opacity: 0.32, backgroundColor: local.ink },
  "37.5%": { opacity: local.off, backgroundColor: local.ink },
  "100%": { opacity: local.off, backgroundColor: local.ink },
})
const snake = stylex.keyframes({
  "0%": { opacity: 1, backgroundColor: local.lead },
  "12.5%": { opacity: 1, backgroundColor: local.ink },
  "37.5%": { opacity: local.off, backgroundColor: local.ink },
  "100%": { opacity: local.off, backgroundColor: local.ink },
})
const scan = stylex.keyframes({
  "0%": { opacity: 1, backgroundColor: local.lead },
  "33.333%": { opacity: 0.45, backgroundColor: local.ink },
  "66.667%": { opacity: local.off, backgroundColor: local.ink },
  "100%": { opacity: local.off, backgroundColor: local.ink },
})
const dither = stylex.keyframes({
  "0%": { opacity: 1, backgroundColor: local.lead },
  "11.111%": { opacity: 1, backgroundColor: local.ink },
  "50%": { opacity: local.off, backgroundColor: local.ink },
  "100%": { opacity: local.off, backgroundColor: local.ink },
})
const pulse = stylex.keyframes({
  "0%": { opacity: 1, backgroundColor: local.lead },
  "25%": { opacity: 0.45, backgroundColor: local.ink },
  "50%": { opacity: local.off, backgroundColor: local.ink },
  "100%": { opacity: local.off, backgroundColor: local.ink },
})
/** The bar's head hops along the five cells and back. */
const bounce = stylex.keyframes({
  from: { transform: "translateX(0)" },
  to: { transform: "translateX(calc(4 * (100% + var(--wlkr-pixel-spinner-size) * .05)))" },
})

const styles = stylex.create({
  root: {
    "--wlkr-pixel-spinner-lead": `${local.ink}`,
    position: "relative",
    display: "inline-block",
    flex: "none",
    width: local.size,
    height: local.size,
    verticalAlign: local.baseline,
    color: "inherit",
    lineHeight: 0,
  },
  accent: { "--wlkr-pixel-spinner-lead": `${local.brand}` },
  knobs: (size: string, cycle: string) => ({ "--wlkr-pixel-spinner-size": size, "--wlkr-pixel-spinner-t": cycle }),
  bar: { height: `calc(${local.size} * .2)`, verticalAlign: local.barBaseline },
  contents: { display: "contents" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gridTemplateRows: "repeat(3, 1fr)",
    gap: `calc(${local.size} * .12)`,
    width: "100%",
    height: "100%",
  },
  track: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: `calc(${local.size} * .05)`,
    width: "100%",
    height: "100%",
  },
  cell: { display: "block", borderRadius: 0, backgroundColor: `${local.ink}`, opacity: local.off },
  /** A cell with a phase steps through its variant's keyframes, offset by its delay. Reduced motion stops it. */
  phase: {
    animationDuration: local.cycle,
    animationTimingFunction: "steps(1, end)",
    animationIterationCount: "infinite",
    animationFillMode: "both",
  },
  orbit: { animationName: { default: orbit, [media.reducedMotion]: "none" } },
  snake: { animationName: { default: snake, [media.reducedMotion]: "none" } },
  scan: { animationName: { default: scan, [media.reducedMotion]: "none" } },
  dither: { animationName: { default: dither, [media.reducedMotion]: "none" } },
  pulse: { animationName: { default: pulse, [media.reducedMotion]: "none" } },
  delay: (delay: string) => ({ animationDelay: delay }),
  /** With reduced motion the first half of the cycle stays lit and the lead keeps its colour: a still, half-filled pattern. */
  still: { opacity: { default: local.off, [media.reducedMotion]: 1 } },
  stillLead: { backgroundColor: { default: `${local.ink}`, [media.reducedMotion]: `${local.lead}` } },
  head: {
    position: "absolute",
    top: 0,
    left: 0,
    width: `calc((100% - ${local.size} * .2) / 5)`,
    height: "100%",
    opacity: 1,
    backgroundColor: `${local.lead}`,
    transform: `translateX(calc(2 * (100% + ${local.size} * .05)))`,
    animationName: { default: bounce, [media.reducedMotion]: "none" },
    animationDuration: `calc(${local.cycle} / 2)`,
    animationTimingFunction: "steps(4, jump-none)",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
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

/** Tiny inline loading indicators drawn on square pixels with stepped CSS motion. */
export function PixelSpinner({ variant = "orbit", size = "1em", speed = 900, accent = false, label = "Loading", className, xstyle, ...props }: PixelSpinnerProps) {
  const safeVariant: Variant = VARIANTS.includes(variant) ? variant : "orbit"
  const cycle = Number.isFinite(speed) && speed > 0 ? speed : 900

  let body: React.ReactNode
  if (safeVariant === "bar") {
    body = (
      <span {...stylex.props(styles.track)}>
        {[0, 1, 2, 3, 4].map(i => <span key={i} {...stylex.props(styles.cell)} />)}
        <span {...stylex.props(styles.cell, styles.head)} />
      </span>
    )
  } else {
    const { steps, phases } = GRIDS[safeVariant]
    body = (
      <span {...stylex.props(styles.grid)}>
        {phases.map((phase, i) => {
          if (phase < 0) return <span key={i} {...stylex.props(styles.cell)} />
          const delay = -(((steps - phase) % steps) / steps) * cycle
          return (
            <span
              key={i}
              {...stylex.props(
                styles.cell,
                phase < steps / 2 && styles.still,
                phase === 0 && styles.stillLead,
                styles.phase,
                styles[safeVariant],
                styles.delay(`${Math.round(delay)}ms`),
              )}
            />
          )
        })}
      </span>
    )
  }

  const sx = stylex.props(styles.root, accent && styles.accent, styles.knobs(size, `${cycle}ms`), safeVariant === "bar" && styles.bar, xstyle)
  return (
    <span {...props} role="status" data-variant={safeVariant} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <span aria-hidden="true" {...stylex.props(styles.contents)}>{body}</span>
      <span {...stylex.props(styles.sr)}>{label}</span>
    </span>
  )
}
