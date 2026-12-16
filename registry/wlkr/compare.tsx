"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"

export type CompareProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "onChange" | "style"> & {
  /** Shown left of the divider, laid over `after`. */
  before: React.ReactNode
  /** Shown right of the divider. Without `aspectRatio` it sets the size. */
  after: React.ReactNode
  beforeLabel?: string
  afterLabel?: string
  /** Controlled divider position, 0–100 from the left. Pair with `onPositionChange`. */
  position?: number
  onPositionChange?: (position: number) => void
  /** Uncontrolled starting position, 0–100. */
  defaultPosition?: number
  /** Reserves this ratio up front, e.g. `16 / 10` or `"4 / 3"`. */
  aspectRatio?: number | string
  /** Small corner labels that fade as the divider nears them. */
  showLabels?: boolean
  /** One small sweep the first time it scrolls into view. */
  hint?: boolean
  /** Accessible name of the slider. */
  label?: string
  /** Where the comparison sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Compare has. Compare keeps its own fallbacks, so it renders without the WLKR theme. Its colours are
 *  written in place in the styles, because StyleX's lint wants literals there: ink is var(--foreground, currentColor),
 *  paper is var(--background, #fff), the empty frame is var(--muted, #f3f3f3) and the focus ring is var(--ring, currentColor). */
const local = {
  tagInset: "12px",
  tagPadBlock: "4px",
  tagPadInline: "7px",
  tagSize: "11px",
  tagFade: "160ms",
  lineWidth: "4px",
  hairline: "1px",
  handle: "44px",
  grip: "32px",
  gripRadius: "2px",
  ring: "2px",
  ringGap: "4px",
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "block",
    overflow: "hidden",
    userSelect: "none",
    touchAction: "pan-y",
    cursor: "ew-resize",
    color: "var(--foreground, currentColor)",
    backgroundColor: "var(--muted, #f3f3f3)",
  },
  /** The divider position, 0–100, read by the clip, the line, the handle and the labels. */
  at: (position: string) => ({ "--wlkr-compare-p": position }),
  ratio: (aspectRatio: string) => ({ aspectRatio }),
  layer: { position: "relative", width: "100%" },
  /** Laid over the frame: always for before, and for after too once a ratio sets the size. */
  cover: { position: "absolute", inset: 0, height: "100%" },
  before: { zIndex: 1, clipPath: "inset(0 calc(100% - var(--wlkr-compare-p) * 1%) 0 0)" },
  tag: {
    position: "absolute",
    top: local.tagInset,
    zIndex: 1,
    paddingBlock: local.tagPadBlock,
    paddingInline: local.tagPadInline,
    fontSize: local.tagSize,
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: 0,
    whiteSpace: "nowrap",
    borderRadius: 0,
    backgroundColor: "var(--foreground, #010101)",
    color: "var(--background, #fff)",
    transitionProperty: "opacity",
    transitionDuration: local.tagFade,
    transitionTimingFunction: "ease",
  },
  /** Each label fades out over the 14 points before the divider reaches it. */
  tagBefore: { left: local.tagInset, opacity: "clamp(0, (var(--wlkr-compare-p) - 12) / 14, 1)" },
  tagAfter: { right: local.tagInset, opacity: "clamp(0, (88 - var(--wlkr-compare-p)) / 14, 1)" },
  line: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "calc(var(--wlkr-compare-p) * 1%)",
    zIndex: 2,
    width: local.lineWidth,
    transform: "translateX(-50%)",
    boxSizing: "border-box",
    borderStyle: "solid",
    borderColor: "var(--foreground, currentColor)",
    borderTopWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: local.hairline,
    borderRightWidth: local.hairline,
    backgroundColor: "var(--background, #fff)",
    pointerEvents: "none",
  },
  handle: {
    position: "absolute",
    top: "50%",
    left: "calc(var(--wlkr-compare-p) * 1%)",
    zIndex: 3,
    display: "grid",
    placeItems: "center",
    width: local.handle,
    height: local.handle,
    transform: "translate(-50%, -50%)",
    outlineStyle: "none",
    cursor: "ew-resize",
  },
  grip: {
    display: "grid",
    placeItems: "center",
    boxSizing: "border-box",
    width: local.grip,
    height: local.grip,
    borderWidth: local.hairline,
    borderStyle: "solid",
    borderColor: "var(--background, #fff)",
    borderRadius: local.gripRadius,
    backgroundColor: "var(--foreground, currentColor)",
    color: "var(--background, #fff)",
  },
  /** The grip shows the ring while the handle has keyboard focus, but not while a pointer drags it. */
  gripRing: {
    outlineWidth: { default: null, [stylex.when.ancestor(":focus-visible")]: local.ring },
    outlineStyle: { default: null, [stylex.when.ancestor(":focus-visible")]: "solid" },
    outlineColor: { default: null, [stylex.when.ancestor(":focus-visible")]: "var(--ring, currentColor)" },
  },
  gripRingGap: { outlineOffset: { default: null, [stylex.when.ancestor(":focus-visible")]: local.ringGap } },
  icon: { display: "block" },
})

const clamp = (input: unknown, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(100, Math.max(0, number))
}
const ratioOf = (input: unknown) => typeof input === "number" ? (Number.isFinite(input) && input > 0 ? String(input) : undefined) : typeof input === "string" && input.trim() ? input : undefined
const STEPS: Record<string, number> = { ArrowLeft: -2, ArrowRight: 2, ArrowDown: -2, ArrowUp: 2, PageDown: -10, PageUp: 10 }
const HINT_MS = 1100
const HINT_REACH = 12

type Press = { id: number; x: number; y: number; offset: number; dragging: boolean }

/** Moves the divider between renders by writing the same inline value a render would. */
const paint = (element: HTMLElement | null, value: number) => {
  const { style } = stylex.props(styles.at(String(value)))
  if (element && style) for (const [name, next] of Object.entries(style)) element.style.setProperty(name, String(next))
}

/** Before and after, either side of a divider you can drag, click or move with the arrow keys. */
export function Compare({ before, after, beforeLabel = "Before", afterLabel = "After", position, onPositionChange, defaultPosition = 50, aspectRatio, showLabels = true, hint = true, label = "Comparison position", className, xstyle, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, ...props }: CompareProps) {
  const controlled = position !== undefined
  const [committed, setCommitted] = React.useState(() => clamp(defaultPosition, 50))
  const shown = controlled ? clamp(position, 50) : committed
  const root = React.useRef<HTMLDivElement>(null)
  const handle = React.useRef<HTMLDivElement>(null)
  const current = React.useRef(shown)
  const press = React.useRef<Press | null>(null)
  const touched = React.useRef(false)
  const [pointer, setPointer] = React.useState(false)
  const stopHint = React.useRef<() => void>(() => {})
  const changeRef = React.useRef(onPositionChange)
  const ratio = ratioOf(aspectRatio)

  React.useEffect(() => { changeRef.current = onPositionChange })
  React.useEffect(() => { current.current = shown }, [shown])

  function move(value: number, settle: boolean) {
    const next = clamp(value, current.current)
    const changed = next !== current.current
    touched.current = true
    stopHint.current()
    if (!controlled) {
      current.current = next
      paint(root.current, next)
      if (settle) setCommitted(next)
    }
    if (changed) changeRef.current?.(next)
  }

  const fromPointer = (clientX: number) => {
    const rect = root.current?.getBoundingClientRect()
    return rect && rect.width > 0 ? ((clientX - rect.left) / rect.width) * 100 : current.current
  }

  React.useEffect(() => {
    const element = root.current
    if (!element || !hint) return
    let raf = 0
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
      paint(element, current.current)
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      if (touched.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const start = performance.now()
      const base = current.current
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / HINT_MS)
        const sweep = (Math.sin(t * Math.PI * 2) * Math.sin(t * Math.PI)) / 0.77
        paint(element, Math.min(100, Math.max(0, base - HINT_REACH * sweep)))
        if (t < 1) raf = requestAnimationFrame(tick)
        else stop()
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    observer.observe(element)
    stopHint.current = () => { if (raf) stop() }
    return () => { observer.disconnect(); cancelAnimationFrame(raf); stopHint.current = () => {} }
  }, [hint])

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    onPointerDown?.(event)
    if (event.defaultPrevented || press.current || (event.pointerType === "mouse" && event.button !== 0)) return
    const dragging = event.pointerType !== "touch"
    const rect = event.currentTarget.getBoundingClientRect()
    const onHandle = handle.current?.contains(event.target as Node) ?? false
    const offset = onHandle ? rect.left + (current.current / 100) * rect.width - event.clientX : 0
    press.current = { id: event.pointerId, x: event.clientX, y: event.clientY, offset, dragging }
    touched.current = true
    stopHint.current()
    event.currentTarget.setPointerCapture(event.pointerId)
    if (dragging) {
      event.preventDefault()
      setPointer(true)
      handle.current?.focus({ preventScroll: true })
      move(fromPointer(event.clientX + offset), false)
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event)
    const active = press.current
    if (!active || active.id !== event.pointerId) return
    if (!active.dragging) {
      const dx = Math.abs(event.clientX - active.x), dy = Math.abs(event.clientY - active.y)
      if (dy > 8 && dy >= dx) {
        press.current = null
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
        return
      }
      if (dx <= 8 || dx <= dy) return
      active.dragging = true
    }
    move(fromPointer(event.clientX + active.offset), false)
  }

  function finish(event: React.PointerEvent<HTMLDivElement>, cancelled: boolean) {
    const active = press.current
    if (!active || active.id !== event.pointerId) return
    press.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    if (active.dragging || !cancelled) move(active.dragging || cancelled ? current.current : fromPointer(event.clientX + active.offset), true)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    setPointer(false)
    const base = Math.round(current.current)
    let next: number | undefined
    if (event.key === "Home") next = 0
    else if (event.key === "End") next = 100
    else if (event.key in STEPS) next = base + STEPS[event.key] * (event.shiftKey && event.key.startsWith("Arrow") ? 5 : 1)
    if (next === undefined) return
    event.preventDefault()
    move(next, true)
  }

  const rounded = Math.round(shown)
  const sx = stylex.props(styles.root, styles.at(String(shown)), ratio !== undefined && styles.ratio(ratio), xstyle)
  return (
    <div
      {...props}
      ref={root}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-ratio={ratio !== undefined}
      data-pointer={pointer ? "" : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={event => { onPointerUp?.(event); finish(event, false) }}
      onPointerCancel={event => { onPointerCancel?.(event); finish(event, true) }}
      onDragStart={event => event.preventDefault()}
    >
      <div {...stylex.props(styles.layer, styles.cover, styles.before)} data-wlkr-media="">
        {before}
        {showLabels && <span {...stylex.props(styles.tag, styles.tagBefore)}>{beforeLabel}</span>}
      </div>
      <div {...stylex.props(styles.layer, ratio !== undefined && styles.cover)} data-wlkr-media="">
        {after}
        {showLabels && <span {...stylex.props(styles.tag, styles.tagAfter)}>{afterLabel}</span>}
      </div>
      <span {...stylex.props(styles.line)} aria-hidden="true" />
      <div
        ref={handle}
        {...stylex.props(styles.handle, stylex.defaultMarker())}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={rounded}
        aria-valuetext={`${rounded}% ${beforeLabel}, ${100 - rounded}% ${afterLabel}`}
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        onFocus={() => { touched.current = true; stopHint.current() }}
        onBlur={() => setPointer(false)}
      >
        <span {...stylex.props(styles.grip, styles.gripRingGap, !pointer && styles.gripRing)} aria-hidden="true">
          <svg {...stylex.props(styles.icon)} width="16" height="10" viewBox="0 0 16 10" fill="currentColor" shapeRendering="crispEdges" focusable="false">
            <path d="M0 4h2v2H0zM2 2h2v2H2zM2 6h2v2H2zM4 0h2v2H4zM4 8h2v2H4zM14 4h2v2h-2zM12 2h2v2h-2zM12 6h2v2h-2zM10 0h2v2h-2zM10 8h2v2h-2z" />
          </svg>
        </span>
      </div>
    </div>
  )
}
