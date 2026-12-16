"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media } from "./tokens.stylex"

export type PixelBurstHandle = {
  /** Fire a burst at x, y (px from the wrapper's top left). Centre by default. */
  burst: (x?: number, y?: number) => void
}

export type PixelBurstProps = Omit<React.ComponentPropsWithoutRef<"span">, "children" | "style"> & {
  children?: React.ReactNode
  /** Pixels per burst. */
  count?: number
  /** Furthest travel in px. */
  spread?: number
  /** Length of one burst in ms. */
  duration?: number
  /** "click" bursts on every click inside; "manual" only through the ref. */
  trigger?: "click" | "manual"
  disabled?: boolean
  ref?: React.Ref<PixelBurstHandle>
  /** Where the wrapper sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Particle = { dx: number; dy: number; size: number; brand: boolean; delay: number }
type Burst = { id: number; x: number; y: number; particles: Particle[] }

const SIZES = [3, 4, 6]

/** mulberry32: small, fast, deterministic. */
function makeRandom(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeParticles(seed: number, count: number, spread: number, duration: number): Particle[] {
  const rand = makeRandom(seed)
  const n = Math.max(1, Math.round(count))
  return Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 + (rand() - 0.5) * (Math.PI / n) * 1.6
    const distance = spread * (0.5 + rand() * 0.5)
    return {
      dx: Math.round(Math.cos(angle) * distance),
      dy: Math.round(Math.sin(angle) * distance),
      size: SIZES[Math.floor(rand() * SIZES.length)],
      brand: rand() < 0.45,
      delay: Math.round(rand() * duration * 0.12),
    }
  })
}

/** Effects only PixelBurst has. Everything else comes from the tokens. */
const local = {
  /** A pixel flies for 70% of the burst in six steps, then shrinks away over the last 40% in three. */
  fly: "calc(var(--wlkr-pixel-burst-t) * .7)",
  shrink: "calc(var(--wlkr-pixel-burst-t) * .4)",
  shrinkAt: "calc(var(--wlkr-pixel-burst-d) + var(--wlkr-pixel-burst-t) * .6)",
  flySteps: "steps(6, end)",
  shrinkSteps: "steps(3, end)",
}

const fly = stylex.keyframes({ from: { translate: "0 0" }, to: { translate: "var(--wlkr-pixel-burst-dx) var(--wlkr-pixel-burst-dy)" } })
const shrink = stylex.keyframes({ from: { scale: 1 }, to: { scale: 0 } })

const styles = stylex.create({
  root: { display: "inline-block", position: "relative" },
  /** Reduced motion makes no bursts; hiding the layer is a second guard. */
  layer: {
    display: { default: null, [media.reducedMotion]: "none" },
    position: "absolute",
    inset: 0,
    overflow: "visible",
    pointerEvents: "none",
    zIndex: 1,
  },
  pixel: {
    position: "absolute",
    display: "block",
    borderRadius: 0,
    backgroundColor: color.contentPrimary,
    translate: "0 0",
    scale: 1,
    animationName: `${fly}, ${shrink}`,
    animationDuration: `${local.fly}, ${local.shrink}`,
    // valid-styles reads a timing function only from a string or template literal.
    animationTimingFunction: `${local.flySteps}, ${local.shrinkSteps}`,
    animationDelay: `var(--wlkr-pixel-burst-d), ${local.shrinkAt}`,
    animationFillMode: "both",
  },
  brand: { backgroundColor: color.brand },
  /** Where a pixel starts, its size, where it lands, when it leaves and how long the burst runs. */
  place: (left: string, top: string, size: string, dx: string, dy: string, delay: string, duration: string) => ({
    left,
    top,
    width: size,
    height: size,
    "--wlkr-pixel-burst-dx": dx,
    "--wlkr-pixel-burst-dy": dy,
    "--wlkr-pixel-burst-d": delay,
    "--wlkr-pixel-burst-t": duration,
  }),
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** Wrap anything. Click it and square pixels fly out from the point you hit. */
export function PixelBurst({
  children,
  count = 18,
  spread = 56,
  duration = 520,
  trigger = "click",
  disabled = false,
  className,
  xstyle,
  onClick,
  ref,
  ...props
}: PixelBurstProps) {
  const [bursts, setBursts] = React.useState<Burst[]>([])
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const seedRef = React.useRef(0x5eed)
  const idRef = React.useRef(0)
  const timersRef = React.useRef(new Set<ReturnType<typeof setTimeout>>())

  React.useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach(clearTimeout)
      timers.clear()
    }
  }, [])

  const burst = React.useCallback(
    (x?: number, y?: number) => {
      const root = rootRef.current
      if (disabled || !root) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const rect = root.getBoundingClientRect()
      seedRef.current = (seedRef.current * 1664525 + 1013904223) >>> 0
      const id = ++idRef.current
      const particles = makeParticles(seedRef.current, count, spread, duration)
      const next: Burst = { id, x: x ?? rect.width / 2, y: y ?? rect.height / 2, particles }
      setBursts(list => [...list, next])
      const longest = Math.max(...particles.map(p => p.delay)) + duration + 60
      const timer = setTimeout(() => {
        timersRef.current.delete(timer)
        setBursts(list => list.filter(b => b.id !== id))
      }, longest)
      timersRef.current.add(timer)
    },
    [disabled, count, spread, duration],
  )

  React.useImperativeHandle(ref, () => ({ burst }), [burst])

  const handleClick = (event: React.MouseEvent<HTMLSpanElement>) => {
    onClick?.(event)
    if (trigger !== "click" || event.defaultPrevented) return
    if (event.detail === 0) return burst()
    const rect = event.currentTarget.getBoundingClientRect()
    burst(event.clientX - rect.left, event.clientY - rect.top)
  }

  return (
    <span {...props} ref={rootRef} {...withClass(stylex.props(styles.root, xstyle), className)} onClick={handleClick}>
      {children}
      <span {...stylex.props(styles.layer)} aria-hidden="true">
        {bursts.map(b =>
          b.particles.map((p, i) => (
            <span
              key={`${b.id}-${i}`}
              {...stylex.props(
                styles.pixel,
                p.brand && styles.brand,
                styles.place(`${b.x - p.size / 2}px`, `${b.y - p.size / 2}px`, `${p.size}px`, `${p.dx}px`, `${p.dy}px`, `${p.delay}ms`, `${duration}ms`),
              )}
            />
          )),
        )}
      </span>
    </span>
  )
}
