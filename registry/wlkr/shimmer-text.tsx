"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media } from "./tokens.stylex"

export type ShimmerTextProps = Omit<React.HTMLAttributes<HTMLElement>, "children" | "style"> & {
  /** Plain text only, so it can be drawn twice without repeating markup. */
  children: string
  /** `false` settles to the normal text colour, for the moment the work finishes. */
  active?: boolean
  /** Milliseconds per pass, 600–6000. A short rest follows each pass. */
  duration?: number
  /** Width of the light band in characters, 2–24. */
  spread?: number
  as?: "span" | "p" | "div"
  /** Where the text sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const CHECKER = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2' height='2' shape-rendering='crispEdges'%3E%3Crect width='1' height='1'/%3E%3Crect x='1' y='1' width='1' height='1'/%3E%3C/svg%3E\")"
const EDGE = "linear-gradient(90deg,#0005 0 20%,#000a 20% 40%,#000 40% 60%,#000a 60% 80%,#0005 80% 100%)"
const CORE = "linear-gradient(90deg,#0000 0 40%,#000 40% 60%,#0000 60% 100%)"

/** Values only ShimmerText has. Everything else comes from the tokens. */
const local = {
  /** A solid core, a stepped edge and a 2px checkerboard, so the band's edge dithers. */
  mask: `${CORE},${EDGE},${CHECKER}`,
  checker: "4px",
  settle: "240ms",
  soft: "cubic-bezier(.2,.7,.2,1)",
  band: "var(--wlkr-shimmer-text-band)",
}

/** The band crosses in the first 70% of a cycle and rests for the rest. */
const sweep = stylex.keyframes({
  "0%": { maskPosition: `calc(0% - ${local.band}) 0, calc(0% - ${local.band}) 0, 0 0` },
  "70%": { maskPosition: `calc(100% + ${local.band}) 0, calc(100% + ${local.band}) 0, 0 0` },
  "100%": { maskPosition: `calc(100% + ${local.band}) 0, calc(100% + ${local.band}) 0, 0 0` },
})

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-block",
    maxWidth: "100%",
    whiteSpace: "nowrap",
    color: color.contentSecondary,
    transitionProperty: "color",
    transitionDuration: local.settle,
    transitionTimingFunction: `${local.soft}`,
  },
  block: { display: "block", width: "fit-content" },
  done: { color: color.contentPrimary },
  light: {
    position: "absolute",
    inset: 0,
    display: "none",
    color: color.contentPrimary,
    whiteSpace: "inherit",
    pointerEvents: "none",
    userSelect: "none",
    maskImage: `${local.mask}`,
    maskRepeat: "no-repeat, no-repeat, repeat",
    maskSize: `${local.band} 100%, ${local.band} 100%, ${local.checker} ${local.checker}`,
    // eslint-disable-next-line @stylexjs/valid-styles -- one value per mask layer: valid CSS the rule's list does not cover
    maskComposite: "add, intersect, add",
    animationName: sweep,
    animationIterationCount: "infinite",
  },
  /** The band is drawn only while active, with mask support and without reduced motion. */
  shining: { display: { default: "none", "@supports ((mask-image: none) or (-webkit-mask-image: none))": { default: "block", [media.reducedMotion]: "none" } } },
  paused: { animationPlayState: "paused" },
  /** One step per character crossed, so the band moves a character at a time. */
  pace: (band: string, cycle: string, steps: string) => ({
    "--wlkr-shimmer-text-band": band,
    animationDuration: cycle,
    animationTimingFunction: steps,
  }),
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}

const subscribeVisibility = (notify: () => void) => {
  document.addEventListener("visibilitychange", notify)
  return () => document.removeEventListener("visibilitychange", notify)
}

/** Readable grey text with a stepped, dithered band of light passing through it while work is in progress. */
export function ShimmerText({ children, active = true, duration = 1600, spread = 6, as: Tag = "span", className, xstyle, ...props }: ShimmerTextProps) {
  const text = typeof children === "string" ? children : String(children ?? "")
  const pass = clamp(duration, 600, 6000, 1600)
  const band = Math.round(clamp(spread, 2, 24, 6))
  const [element, setElement] = React.useState<HTMLElement | null>(null)
  const [inView, setInView] = React.useState(false)
  const visible = React.useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => true)

  React.useEffect(() => {
    if (!element || !active) return
    const observer = new IntersectionObserver(entries => setInView(entries.some(entry => entry.isIntersecting)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [element, active])

  const cycle = `${Math.round(pass / 0.7)}ms`
  const steps = `steps(${Math.max(1, Array.from(text).length + band)}, end)`

  return (
    <Tag {...props} ref={setElement} {...withClass(stylex.props(styles.root, Tag !== "span" && styles.block, !active && styles.done, xstyle), className)}>
      {text}
      <span {...stylex.props(styles.light, styles.pace(`calc(${band} * 1ch)`, cycle, steps), active && styles.shining, !(inView && visible) && styles.paused)} aria-hidden="true">{text}</span>
    </Tag>
  )
}
