"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, focus, media, radius, space, text, weight } from "./tokens.stylex"

export type PagerProps = Omit<React.ComponentPropsWithoutRef<"nav">, "children" | "aria-label" | "onChange" | "style"> & {
  /** The current page, 1-based. Clamped into 1…count. */
  page: number
  onPageChange?: (page: number) => void
  /** Total pages. Below 1 renders nothing. */
  count: number
  /** When given, every control is a real link to this address, for crawlable pagination. */
  getHref?: (page: number) => string
  /** Pages shown either side of the current one in the number strip, 0–3. */
  siblings?: number
  /** False shows only the arrows and the counter. */
  showPages?: boolean
  /** Accessible name for the navigation landmark. */
  label?: string
  /** Where the pager sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Slot = number | "start" | "end"

/** Values only Pager has. Everything else comes from the tokens. */
const local = {
  /** Every control keeps a 44px hit area; page cells shrink below it only when the row runs out of room. */
  hit: "44px",
  chevron: "12px",
  counter: "15px",
  digitGap: ".35em",
  ringGap: "3px",
  dim: ".4",
  /** The square that marks the current page, and how far it sits above the cell's foot. */
  dot: "5px",
  dotHalf: "2.5px",
  dotLift: "7px",
  glide: "380ms",
}

const styles = stylex.create({
  root: { display: "block", width: "100%", containerType: "inline-size", color: color.contentPrimary, lineHeight: 1 },
  row: { display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: space[5] },
  steps: { display: "flex", alignItems: "center" },
  arrow: {
    display: "grid",
    placeItems: "center",
    flex: "none",
    width: local.hit,
    height: local.hit,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.xs,
    backgroundColor: "transparent",
    color: "inherit",
    cursor: "pointer",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  arrowBlocked: { color: color.contentSecondary, opacity: local.dim, cursor: "default" },
  chevron: { display: "block", width: local.chevron, height: local.chevron },
  flip: { transform: "scaleX(-1)" },
  counter: {
    display: "inline-flex",
    alignItems: "center",
    gap: local.digitGap,
    paddingBlock: 0,
    paddingInline: space[1],
    fontSize: local.counter,
    fontWeight: weight.medium,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum"',
  },
  digits: { display: "inline-flex" },
  wheel: { display: "block", width: "1ch", height: "1em", overflow: "hidden" },
  strip: { display: "block", whiteSpace: "pre", lineHeight: "1em", willChange: "transform" },
  at: (transform: string) => ({ transform }),
  total: { color: color.contentSecondary },
  /** Each cell is 44px wide, or an equal share of the row when that is narrower. */
  pages: {
    "--wlkr-pager-cell": `min(${local.hit}, calc(100cqi / var(--wlkr-pager-slots)))`,
    position: "relative",
    display: "flex",
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  slots: (count: string) => ({ "--wlkr-pager-slots": count }),
  cell: {
    display: "grid",
    placeItems: "center",
    flex: "none",
    width: "var(--wlkr-pager-cell)",
    height: local.hit,
    fontSize: text.sm,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum"',
    color: color.contentSecondary,
  },
  page: {
    display: "grid",
    placeItems: "center",
    width: "100%",
    height: "100%",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.xs,
    backgroundColor: "transparent",
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    lineHeight: "inherit",
    color: { default: "inherit", "@media (hover: hover)": { default: "inherit", ":hover": color.contentPrimary } },
    textDecoration: "none",
    cursor: "pointer",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: "ease",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  current: { color: color.contentPrimary, cursor: "default" },
  mark: {
    position: "absolute",
    left: 0,
    bottom: local.dotLift,
    width: local.dot,
    height: local.dot,
    backgroundColor: color.brand,
    pointerEvents: "none",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.glide,
    transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
  },
  spoken: { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

const DIGITS = "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
const DURATION = 380
const STAGGER = 40

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}
const wrap = (position: number) => ((position % 10) + 10) % 10
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

/** cubic-bezier(.2,.7,.2,1), solved for y at time x. */
const ease = (x: number) => {
  let t = x
  for (let index = 0; index < 6; index++) {
    const error = 0.6 * t * (1 - t) ** 2 + 0.6 * t * t * (1 - t) + t ** 3 - x
    const slope = 0.6 * (1 - t) ** 2 + 2.4 * t * t
    if (Math.abs(slope) < 1e-6) break
    t = Math.min(1, Math.max(0, t - error / slope))
  }
  return 2.1 * t * (1 - t) ** 2 + 3 * t * t * (1 - t) + t ** 3
}

/** Always the same number of slots for a given count and siblings, so the strip never changes width. */
function slotsFor(page: number, count: number, siblings: number): Slot[] {
  const total = siblings * 2 + 5
  if (count <= total) return range(1, count)
  if (page <= siblings + 3) return [...range(1, siblings * 2 + 3), "end", count]
  if (page >= count - siblings - 2) return [1, "start", ...range(count - siblings * 2 - 2, count)]
  return [1, "start", ...range(page - siblings, page + siblings), "end", count]
}

const subscribeMotion = (notify: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", notify)
  return () => media.removeEventListener("change", notify)
}

function Wheel({ digit, direction, delay, reduced }: { digit: number; direction: number; delay: number; reduced: boolean }) {
  const strip = React.useRef<HTMLSpanElement>(null)
  const [resting] = React.useState(digit)
  const motion = React.useRef({ position: digit, target: digit, frame: 0, moving: false })
  React.useEffect(() => {
    const element = strip.current, state = motion.current
    if (!element || digit === state.target) return
    cancelAnimationFrame(state.frame)
    const place = (position: number) => { element.style.transform = `translateY(${-wrap(position)}em)` }
    const sign = direction < 0 ? -1 : 1
    const from = state.position
    const distance = sign * wrap(sign * (digit - from))
    state.target = digit
    if (reduced || Math.abs(distance) < 0.001) { state.position = digit; state.moving = false; place(digit); return }
    const start = performance.now() + (state.moving ? 0 : delay)
    state.moving = true
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / DURATION))
      state.position = t < 1 ? from + distance * ease(t) : digit
      state.moving = t < 1
      place(state.position)
      if (t < 1) state.frame = requestAnimationFrame(step)
    }
    state.frame = requestAnimationFrame(step)
  }, [digit, direction, delay, reduced])
  React.useEffect(() => {
    const state = motion.current
    return () => cancelAnimationFrame(state.frame)
  }, [])
  return <span {...stylex.props(styles.wheel)}><span ref={strip} {...stylex.props(styles.strip, styles.at(`translateY(${-resting}em)`))}>{DIGITS}</span></span>
}

function Chevron({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true" focusable="false" {...stylex.props(styles.chevron, flip && styles.flip)}>
      <path fill="currentColor" d="M7 1h2v2H7zM5 3h2v2H5zM3 5h2v2H3zM5 7h2v2H5zM7 9h2v2H7z" />
    </svg>
  )
}

/** Pagination with a counter that rolls in the direction you moved, plus an optional strip of page numbers. */
export function Pager({ page, onPageChange, count, getHref, siblings = 1, showPages = true, label = "Pagination", className, xstyle, onKeyDown, ...props }: PagerProps) {
  const total = Math.floor(clamp(count, 0, 99999, 0))
  const current = Math.round(clamp(page, 1, Math.max(1, total), 1))
  const around = Math.round(clamp(siblings, 0, 3, 1))
  const reduced = React.useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false)
  const nav = React.useRef<HTMLElement>(null)
  const [view, setView] = React.useState({ page: current, direction: 0 })
  if (view.page !== current) setView({ page: current, direction: Math.sign(current - view.page) })
  if (total < 1) return null

  const go = (next: number) => {
    if (next < 1 || next > total || next === current) return
    const active = document.activeElement
    const edge = next === 1 ? "prev" : next === total ? "next" : null
    if (edge && active instanceof HTMLElement && active.dataset.step === edge) {
      nav.current?.querySelector<HTMLElement>(`[data-step="${edge === "prev" ? "next" : "prev"}"]`)?.focus()
    }
    onPageChange?.(next)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const step = event.key === "ArrowLeft" ? "prev" : event.key === "ArrowRight" ? "next" : null
    const control = step && event.currentTarget.querySelector<HTMLElement>(`[data-step="${step}"]`)
    if (!control || control.matches(":disabled,[aria-disabled=true]")) return
    event.preventDefault()
    control.click()
  }

  const arrow = (step: "prev" | "next") => {
    const target = current + (step === "prev" ? -1 : 1)
    const disabled = target < 1 || target > total
    const shared = { ...stylex.props(styles.arrow, disabled && styles.arrowBlocked), "data-step": step, "aria-label": step === "prev" ? "Previous page" : "Next page" }
    const icon = <Chevron flip={step === "next"} />
    return getHref
      ? <a {...shared} href={disabled ? undefined : getHref(target)} aria-disabled={disabled || undefined} onClick={disabled ? undefined : () => go(target)}>{icon}</a>
      : <button {...shared} type="button" disabled={disabled} onClick={() => go(target)}>{icon}</button>
  }

  const width = String(total).length
  const digits = String(current).padStart(width, "0")
  const slots = slotsFor(current, total, around)

  return (
    <nav {...props} ref={nav} aria-label={label} {...withClass(stylex.props(styles.root, xstyle), className)} onKeyDown={handleKeyDown}>
      <div {...stylex.props(styles.row)}>
        <div {...stylex.props(styles.steps)}>
          {arrow("prev")}
          <span {...stylex.props(styles.counter)} aria-hidden="true">
            <span {...stylex.props(styles.digits)}>
              {[...digits].map((digit, index) => {
                const fromRight = width - 1 - index
                return <Wheel key={fromRight} digit={Number(digit)} direction={view.direction} delay={fromRight * STAGGER} reduced={reduced} />
              })}
            </span>
            <span {...stylex.props(styles.total)}>/ {total}</span>
          </span>
          {arrow("next")}
        </div>
        {showPages && (
          <ul {...stylex.props(styles.pages, styles.slots(String(slots.length)))}>
            {slots.map(slot => typeof slot === "number"
              ? <li key={slot} {...stylex.props(styles.cell)}>{getHref
                ? <a {...stylex.props(styles.page, slot === current && styles.current)} href={getHref(slot)} aria-label={`Page ${slot}`} aria-current={slot === current ? "page" : undefined} onClick={() => go(slot)}>{slot}</a>
                : <button type="button" {...stylex.props(styles.page, slot === current && styles.current)} aria-label={`Page ${slot}`} aria-current={slot === current ? "page" : undefined} onClick={() => go(slot)}>{slot}</button>}</li>
              : <li key={slot} {...stylex.props(styles.cell)} aria-hidden="true">…</li>)}
            <li {...stylex.props(styles.cell, styles.mark, styles.at(`translateX(calc(${slots.indexOf(current)} * var(--wlkr-pager-cell) + var(--wlkr-pager-cell) / 2 - ${local.dotHalf}))`))} aria-hidden="true" />
          </ul>
        )}
      </div>
      <span role="status" {...stylex.props(styles.spoken)}>Page {current} of {total}</span>
    </nav>
  )
}
