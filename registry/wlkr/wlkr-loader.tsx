"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"
import { lensArcAngle, lensBounceCurve, normalizeLensAngle, lensBounceSample, lensSquashMatrix, liquidDefaults, liquidLensFrame } from "@/lib/open-lens-motion"

export type WlkrLoaderProps = {
  variant?: "orbit" | "breathe" | "bars" | "dots"
  size?: number
  duration?: number
  /** Deprecated compatibility input. */
  stagger?: number
  label?: string
  decorative?: boolean
  paused?: boolean
  className?: string
  /** Where the loader sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
  /** Liquid mode: the bowl parts around the arc, pinches off a drop and seals behind it. */
  cutThrough?: boolean
  openingDistance?: number
  splitRadius?: number
  /** Surface tension, 0–24 SVG units. */
  goo?: number
  /** Share of the opening that lifts the rim, 0–1. */
  squish?: number
  /** Ripple as the bowl seals, 0–1. */
  ripple?: number
  /** Deprecated rigid-motion inputs; ignored. */
  cutGap?: number
  openingAngle?: number
  openAt?: number
  closeAt?: number
  arcScale?: number
  tilt?: number
  reverse?: boolean
  easing?: "linear" | "smooth"
  /** Exact static turn, 0–1. Supplying a frame suspends the animation. */
  frame?: number
  startAngle?: number
  loop?: boolean
  /** With liquid mode and loop off: a quick hover where the arc nudges forward, bounces off the bowl at first contact and settles. Duration is the whole bounce. Starts from rest. */
  bounce?: boolean
  restartKey?: number
  onCycleComplete?: () => void
}
const clamp = (value: number, min: number, max: number, fallback: number) => Math.max(min, Math.min(max, Number.isFinite(value) ? value : fallback))
// Exact approved Open Lens paths.
const arcPath = "M-87,-5 C-87,-53 -47,-92 1,-92 C49,-92 89,-53 89,-5 C89,3 83,9 75,9 C67,9 61,3 61,-5 C61,-38 34,-64 1,-64 C-32,-64 -59,-38 -59,-5 C-59,3 -65,9 -73,9 C-81,9 -87,3 -87,-5 Z"
const bodyPath = "M-92,24 C-94,17 -89,12 -82,12 H68 C76,12 81,18 79,25 C70,65 35,91 -7,91 C-48,91 -82,64 -92,24 Z"
/** One full turn of the arc, from wherever it starts. Colour comes from currentColor throughout. */
const turn = stylex.keyframes({
  from: { transform: "rotate(var(--wlkr-loader-start))" },
  to: { transform: "rotate(var(--wlkr-loader-end))" },
})

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    flexShrink: 0,
    verticalAlign: "middle",
    lineHeight: 0,
  },
  box: (size: string) => ({ width: size, height: size }),
  svg: { display: "block", width: "100%", height: "100%", overflow: "hidden" },
  /** The liquid drop leaves the box as it pinches off. */
  svgLiquid: { overflow: "visible" },
  /** Without liquid mode a CSS animation turns the arc. It holds still until the loader is on screen and allowed to move. */
  arc: {
    transformBox: "view-box",
    transformOrigin: "center",
    animationName: turn,
    animationFillMode: "both",
    animationPlayState: "paused",
  },
  running: { animationPlayState: { default: "running", [media.reducedMotion]: "paused" } },
  /** A held frame, or liquid mode, where the frame loop turns the arc instead. */
  held: { animationName: "none" },
  motion: (start: string, end: string, length: string, curve: string, count: string, angle: string) => ({
    "--wlkr-loader-start": start,
    "--wlkr-loader-end": end,
    animationDuration: length,
    animationTimingFunction: curve,
    animationIterationCount: count,
    transform: angle,
  }),
  srOnly: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

/** Adds the app's class after StyleX's, so StyleX wins any conflict. The plain `wlkr-loader` class stays as a hook for
 *  pages that size the mark from outside, such as a header slot. */
function rootClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return ["wlkr-loader", sx.className, className].filter(Boolean).join(" ")
}

export function WlkrLoader({ variant = "orbit", size = 48, duration = 1800, stagger = 120, label = "Loading", decorative = false, paused = false, className, xstyle, cutThrough = false, openingDistance = liquidDefaults.openingDistance, splitRadius = liquidDefaults.splitRadius, goo = liquidDefaults.goo, squish = liquidDefaults.squish, ripple = liquidDefaults.ripple, arcScale = 1, tilt = -24, reverse = false, easing = "linear", frame, startAngle = 0, loop = true, bounce = false, restartKey = 0, onCycleComplete }: WlkrLoaderProps) {
  const root = React.useRef<HTMLSpanElement>(null)
  const innerRef = React.useRef<SVGPathElement>(null)
  const outerRef = React.useRef<SVGPathElement>(null)
  const arcRef = React.useRef<SVGGElement>(null)
  const blurRef = React.useRef<SVGFEGaussianBlurElement>(null)
  const jellyRef = React.useRef<SVGGElement>(null)
  const progress = React.useRef(0)
  const completed = React.useRef(onCycleComplete)
  const [motion, setMotion] = React.useState(false)
  const dimension = clamp(size, 16, 240, 48)
  const beat = clamp(duration, 300, 10000, 1800)
  const scale = clamp(arcScale, .6, 1.2, 1)
  const angle = clamp(tilt, -60, 60, -24)
  const start = clamp(startAngle, -36000, 36000, 0)
  const fixed = typeof frame === "number" && Number.isFinite(frame) ? clamp(frame, 0, 1, 0) * 360 : undefined
  const id = `wlkr-lens-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const rays = dimension < 96 ? 72 : 160
  const options = React.useMemo(() => ({ openingDistance, splitRadius, goo, squish, ripple, arcScale: scale, reverse }), [openingDistance, splitRadius, goo, squish, ripple, scale, reverse])
  // The closed rest pose is drawn as the plain vector mark: the surface-tension filter would alias small edges.
  const resting = fixed !== undefined ? normalizeLensAngle(fixed) === 0 : !motion && !paused && normalizeLensAngle(start) === 0
  const still = cutThrough && !resting ? liquidLensFrame(fixed ?? start, options, rays) : undefined
  const fluid = clamp(goo, 0, 24, liquidDefaults.goo) > 0
  const curve = React.useMemo(() => cutThrough && bounce && !loop ? lensBounceCurve(options) : null, [cutThrough, bounce, loop, options])

  const transform = `translate(128 128) rotate(${angle})`
  const motionStyle = [
    styles.arc,
    styles.motion(`${start}deg`, `${start + (reverse ? -360 : 360)}deg`, `${beat}ms`, easing === "smooth" ? "cubic-bezier(.77,0,.175,1)" : "linear", loop ? "infinite" : "1", `rotate(${fixed ?? start}deg)`),
    (fixed !== undefined || cutThrough) && styles.held,
    motion && styles.running,
  ]
  void variant; void stagger
  React.useEffect(() => { completed.current = onCycleComplete })
  React.useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let intersecting = false
    const sync = () => setMotion(!paused && !preference.matches && intersecting && !document.hidden && fixed === undefined)
    const observer = new IntersectionObserver(entries => { intersecting = entries[0]?.isIntersecting ?? false; sync() }, { threshold: .05 })
    if (root.current) observer.observe(root.current)
    preference.addEventListener("change", sync); document.addEventListener("visibilitychange", sync); sync()
    return () => { observer.disconnect(); preference.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync) }
  }, [paused, fixed])
  // Leaving a held frame starts a fresh turn, so a hover can replay just by clearing `frame`.
  React.useEffect(() => { progress.current = 0 }, [restartKey, start, cutThrough, fixed])
  // Frame loops write the DOM directly, so a held frame must be redrawn rather than left to React.
  const draw = React.useCallback((turn: number, squash = 0) => {
    jellyRef.current?.setAttribute("transform", curve ? lensSquashMatrix(curve, squash) : "")
    const next = liquidLensFrame(turn, options, rays)
    innerRef.current?.setAttribute("d", next.inner)
    outerRef.current?.setAttribute("d", next.outer)
    blurRef.current?.setAttribute("stdDeviation", next.goo.toFixed(2))
    if (arcRef.current) arcRef.current.style.transform = `rotate(${turn}deg)`
  }, [curve, options, rays])
  React.useEffect(() => { if (cutThrough && fixed !== undefined) draw(fixed) }, [cutThrough, fixed, draw])
  React.useEffect(() => {
    if (!cutThrough || fixed !== undefined || !motion) return
    let request = 0, origin: number | undefined
    const step = (now: number) => {
      origin ??= now - progress.current * beat
      const elapsed = (now - origin) / beat
      if (!loop && elapsed >= 1) { progress.current = 1; draw(curve ? start : lensArcAngle(1, start, reverse, easing)); completed.current?.(); return }
      progress.current = loop ? elapsed % 1 : elapsed
      if (curve) { const bounce = lensBounceSample(curve, progress.current); draw(start + bounce.angle, bounce.squash) }
      else draw(lensArcAngle(progress.current, start, reverse, easing))
      request = requestAnimationFrame(step)
    }
    request = requestAnimationFrame(step)
    return () => cancelAnimationFrame(request)
  }, [cutThrough, fixed, motion, beat, loop, start, reverse, easing, restartKey, curve, draw])
  const arc = () => <g ref={arcRef} {...stylex.props(motionStyle)} data-visible-arc="true" onAnimationEnd={event => { if (event.target === event.currentTarget && !loop && !cutThrough) onCycleComplete?.() }}>
    <g transform={`${transform} scale(${scale})`}><path transform="translate(0 -7)" d={arcPath} fill="currentColor" /></g>
  </g>
  const body = () => <g transform={transform}><path transform="translate(0 8)" d={bodyPath} fill="currentColor" /></g>
  const sx = stylex.props(styles.root, styles.box(`${dimension}px`), xstyle)
  return <span ref={root} {...sx} className={rootClass(sx, className)} role={decorative ? undefined : "status"} aria-hidden={decorative ? true : undefined} data-motion={motion ? "running" : "paused"} data-variant="orbit" data-cut-through={cutThrough}>
    <svg key={`${restartKey}-${cutThrough}`} {...stylex.props(styles.svg, cutThrough && styles.svgLiquid)} viewBox="0 0 256 256" aria-hidden="true" focusable="false" fill="currentColor">
      <defs>
        <clipPath id={`${id}-cover`}><path d="M-128 -128 H128 V20 H-128Z" transform={transform} /></clipPath>
        {still && fluid && <filter id={`${id}-goo`} x="-64" y="-64" width="384" height="384" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation={still.goo.toFixed(2)} />
          <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 56 -26" result="liquid" />
          <feComposite in="SourceGraphic" in2="liquid" operator="atop" />
        </filter>}
      </defs>
      {still ? <g filter={fluid ? `url(#${id}-goo)` : undefined}>
        <g transform={transform}><g ref={jellyRef}><path ref={innerRef} data-piece="inner" d={still.inner} fill="currentColor" /><path ref={outerRef} data-piece="outer" d={still.outer} fill="currentColor" /></g></g>
        {arc()}
      </g> : <><g clipPath={`url(#${id}-cover)`}>{arc()}</g>{body()}</>}
    </svg>
    {!decorative && <span {...stylex.props(styles.srOnly)}>{label}</span>}
  </span>
}
