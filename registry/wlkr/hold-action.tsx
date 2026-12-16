"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Check, Fingerprint } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, focus, media, space, text, weight } from "./tokens.stylex"

/** The fill's right edge: its share of the width, run a little past the end so a full fill covers the button. */
const edge = "var(--wlkr-hold-action-x)"

/** Values only HoldAction has. Everything else comes from the tokens. */
const local = {
  /** A full touch target tall. */
  target: "44px",
  overshoot: "10px",
  leading: 1.3,
  /** The fill's edge is ragged, stepped in from the right in pixel rows. */
  ragged: `polygon(0 0, ${edge} 0, ${edge} 20%, calc(${edge} - 6px) 20%, calc(${edge} - 6px) 40%, calc(${edge} - 2px) 40%, calc(${edge} - 2px) 60%, calc(${edge} - 8px) 60%, calc(${edge} - 8px) 80%, calc(${edge} - 4px) 80%, calc(${edge} - 4px) 100%, 0 100%)`,
  /** Reduced motion keeps the fill, with a straight edge. */
  straight: "inset(0 calc((1 - var(--wlkr-hold-action-p, 0)) * 100%) 0 0)",
  fade: "360ms",
  fadeDelay: "120ms",
  settle: "280ms",
  curve: "cubic-bezier(.2, .7, .2, 1)",
  drop: "2px",
}

/** After confirming, the label dips 2px and comes back. */
const settle = stylex.keyframes({
  "0%": { transform: "translateY(0)" },
  "35%": { transform: `translateY(${local.drop})` },
  "100%": { transform: "translateY(0)" },
})

const styles = stylex.create({
  root: { position: "relative", display: "inline-flex", maxWidth: "100%", verticalAlign: "middle" },
  button: {
    display: "inline-grid",
    maxWidth: "100%",
    minHeight: local.target,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: 0,
    backgroundColor: "transparent",
    backgroundImage: "none",
    color: color.contentPrimary,
    font: "inherit",
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: local.leading,
    textAlign: "left",
    cursor: "pointer",
    userSelect: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- Safari still reads the prefixed name
    WebkitUserSelect: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- iOS only; stops the long-press callout while holding
    WebkitTouchCallout: "none",
    touchAction: "manipulation",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": space[1] },
  },
  disabled: { cursor: "not-allowed", opacity: faded.opacity },
  destructive: { color: color.danger },
  /** The resting layer and the fill share one grid cell, so the fill lies exactly over the label. */
  layer: { gridArea: "1 / 1", display: "grid", alignItems: "center", minHeight: local.target, paddingBlock: 0, paddingInline: space[3] },
  /** Hovering the button tints the resting layer. The fill above lets the pointer through, so the layer is hovered too. */
  hoverable: { backgroundColor: { default: null, "@media (hover: hover)": { default: null, ":hover": color.fillSecondary } } },
  settled: {
    animationName: { default: settle, [media.reducedMotion]: "none" },
    animationDuration: local.settle,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    animationTimingFunction: local.curve,
  },
  fill: {
    "--wlkr-hold-action-x": `calc(var(--wlkr-hold-action-p, 0) * (100% + ${local.overshoot}))`,
    backgroundColor: color.contentPrimary,
    color: color.surfacePage,
    pointerEvents: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a clip path from local
    clipPath: { default: local.ragged, [media.reducedMotion]: local.straight },
  },
  fillDestructive: { backgroundColor: color.danger },
  /** Once confirmed the fill fades away, leaving the done label in the resting layer. */
  fillGone: {
    opacity: 0,
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    transitionTimingFunction: local.curve,
    transitionDelay: local.fadeDelay,
  },
  state: { gridArea: "1 / 1", display: "inline-flex", alignItems: "center", gap: space["2_5"] },
  hidden: { visibility: "hidden" },
  armed: { width: 0, whiteSpace: "nowrap" },
  icon: { width: control.iconMd, height: control.iconMd, flexShrink: 0 },
  success: { color: color.success },
  sr: { position: "absolute", width: "1px", height: "1px", margin: "-1px", padding: 0, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: 0, borderStyle: "none", borderColor: "currentcolor" },
})

const clamp = (value: number, min: number, max: number, fallback: number) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback
const ARM_WINDOW = 4000
const SLOP = 12

export type HoldActionProps = Omit<React.ComponentPropsWithoutRef<"button">, "children" | "onClick" | "type" | "style"> & {
  /** Runs once when the hold completes. A rejected promise returns the control to rest. */
  onConfirm: () => void | Promise<unknown>
  /** The resting label, e.g. "Hold to delete". */
  children: React.ReactNode
  confirmedLabel?: string
  /** Milliseconds to hold, clamped to 400–5000. */
  duration?: number
  /** Milliseconds before returning to rest after confirming; `null` stays confirmed. */
  resetAfter?: number | null
  /** `destructive` fills with the danger colour. */
  tone?: "ink" | "destructive"
  /** Where the control sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Press and hold to confirm. Assistive technology gets a two-step confirm instead of the hold. */
export function HoldAction({ onConfirm, children, confirmedLabel = "Done", duration = 1100, resetAfter = 2200, tone = "ink", disabled = false, className, xstyle, onBlur, onContextMenu, onKeyDown, onKeyUp, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, ...props }: HoldActionProps) {
  const [phase, setPhase] = React.useState<"rest" | "armed" | "confirmed">("rest")
  const [message, setMessage] = React.useState("")
  const hintId = React.useId()
  const button = React.useRef<HTMLButtonElement>(null)
  const progress = React.useRef(0)
  const frame = React.useRef(0)
  const lastFrame = React.useRef(0)
  const holding = React.useRef<"pointer" | "key" | null>(null)
  const pointer = React.useRef<{ id: number; x: number; y: number; touch: boolean; rect: DOMRect } | null>(null)
  const lastInteraction = React.useRef(-Infinity)
  const detachVisibility = React.useRef<(() => void) | null>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const mounted = React.useRef(true)
  const latest = React.useRef({ onConfirm, confirmedLabel, duration: clamp(duration, 400, 5000, 1100), resetAfter: resetAfter === null ? null : clamp(resetAfter, 0, 60000, 2200) })
  React.useEffect(() => { latest.current = { onConfirm, confirmedLabel, duration: clamp(duration, 400, 5000, 1100), resetAfter: resetAfter === null ? null : clamp(resetAfter, 0, 60000, 2200) } })
  React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; cancelAnimationFrame(frame.current); detachVisibility.current?.(); if (timer.current) clearTimeout(timer.current) } }, [])

  function paint(value: number) { progress.current = value; button.current?.style.setProperty("--wlkr-hold-action-p", String(value)) }
  function clearTimer() { if (timer.current) clearTimeout(timer.current); timer.current = null }
  function rest(text = "") { clearTimer(); paint(0); setPhase("rest"); setMessage(text) }

  function confirm() {
    release()
    cancelAnimationFrame(frame.current); frame.current = 0
    clearTimer(); paint(1)
    const { onConfirm: run, confirmedLabel: label, resetAfter: after } = latest.current
    setPhase("confirmed"); setMessage(label)
    if (after !== null) timer.current = setTimeout(() => rest(), after)
    const fail = () => { if (mounted.current) rest("Action failed. Try again.") }
    try { const result = run(); if (result && typeof result.then === "function") result.then(undefined, fail) } catch { fail() }
  }

  function tick(now: number) {
    const elapsed = now - lastFrame.current
    lastFrame.current = now
    if (button.current?.disabled) release()
    const step = elapsed / latest.current.duration
    const next = holding.current ? Math.min(1, progress.current + step) : Math.max(0, progress.current - step * 3)
    paint(next)
    if (holding.current && next >= 1) return confirm()
    frame.current = next > 0 || holding.current ? requestAnimationFrame(tick) : 0
  }

  function start(source: "pointer" | "key") {
    if (phase === "confirmed" || disabled) return
    if (phase === "armed") { clearTimer(); setPhase("rest") }
    setMessage("")
    holding.current = source
    lastInteraction.current = performance.now()
    if (!detachVisibility.current) {
      const onVisibility = () => { if (document.hidden) release() }
      document.addEventListener("visibilitychange", onVisibility)
      detachVisibility.current = () => document.removeEventListener("visibilitychange", onVisibility)
    }
    if (!frame.current) { lastFrame.current = performance.now(); frame.current = requestAnimationFrame(tick) }
  }

  function release() {
    if (!holding.current) return
    holding.current = null
    pointer.current = null
    lastInteraction.current = performance.now()
    detachVisibility.current?.(); detachVisibility.current = null
  }

  function activateWithoutHold(event: React.MouseEvent<HTMLButtonElement>) {
    if (event.detail !== 0 || holding.current || performance.now() - lastInteraction.current < 600 || phase === "confirmed") return
    if (phase === "armed") return confirm()
    setPhase("armed"); setMessage("Press again to confirm")
    clearTimer(); timer.current = setTimeout(() => rest(), ARM_WINDOW)
  }

  const states = (fill: boolean) => <>
    <span {...stylex.props(styles.state, phase !== "rest" && styles.hidden)} aria-hidden={phase !== "rest"}><Fingerprint aria-hidden="true" {...stylex.props(styles.icon)} />{children}</span>
    <span {...stylex.props(styles.state, styles.armed, phase !== "armed" && styles.hidden)} aria-hidden={phase !== "armed"}><Fingerprint aria-hidden="true" {...stylex.props(styles.icon)} />Press again to confirm</span>
    <span {...stylex.props(styles.state, phase !== "confirmed" && styles.hidden)} aria-hidden={phase !== "confirmed"}><Check aria-hidden="true" {...stylex.props(styles.icon, !fill && styles.success)} />{confirmedLabel}</span>
  </>

  const confirmed = phase === "confirmed"
  const sx = stylex.props(styles.root, xstyle)
  return (
    <span {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <button
        {...props}
        ref={button}
        type="button"
        {...stylex.props(styles.button, tone === "destructive" && styles.destructive, disabled && styles.disabled)}
        data-tone={tone}
        data-state={phase}
        disabled={disabled}
        aria-describedby={[hintId, props["aria-describedby"]].filter(Boolean).join(" ")}
        onClick={activateWithoutHold}
        onPointerDown={event => {
          onPointerDown?.(event)
          if (event.button !== 0 || !event.isPrimary) return
          try { event.currentTarget.setPointerCapture(event.pointerId) } catch {}
          pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType !== "mouse", rect: event.currentTarget.getBoundingClientRect() }
          start("pointer")
        }}
        onPointerMove={event => {
          onPointerMove?.(event)
          const origin = pointer.current
          if (holding.current !== "pointer" || !origin || origin.id !== event.pointerId) return
          const { x, y, touch, rect } = origin
          const outside = event.clientX < rect.left - SLOP || event.clientX > rect.right + SLOP || event.clientY < rect.top - SLOP || event.clientY > rect.bottom + SLOP
          if (outside || (touch && Math.hypot(event.clientX - x, event.clientY - y) > 10)) release()
        }}
        onPointerUp={event => { onPointerUp?.(event); if (pointer.current?.id === event.pointerId) release() }}
        onPointerCancel={event => { onPointerCancel?.(event); if (pointer.current?.id === event.pointerId) release() }}
        onLostPointerCapture={event => { onLostPointerCapture?.(event); if (pointer.current?.id === event.pointerId) release() }}
        onKeyDown={event => {
          onKeyDown?.(event)
          if (event.key !== " " && event.key !== "Enter") return
          event.preventDefault()
          if (!event.repeat && !holding.current) start("key")
        }}
        onKeyUp={event => {
          onKeyUp?.(event)
          if (event.key !== " " && event.key !== "Enter") return
          event.preventDefault()
          if (holding.current === "key") release()
        }}
        onBlur={event => { onBlur?.(event); release() }}
        onContextMenu={event => { onContextMenu?.(event); if (holding.current) event.preventDefault() }}
      >
        <span {...stylex.props(styles.layer, !disabled && styles.hoverable, confirmed && styles.settled)}>{states(false)}</span>
        <span {...stylex.props(styles.layer, styles.fill, tone === "destructive" && styles.fillDestructive, confirmed && [styles.settled, styles.fillGone])} aria-hidden="true">{states(true)}</span>
      </button>
      <span id={hintId} {...stylex.props(styles.sr)}>Press and hold to confirm</span>
      <span role="status" {...stylex.props(styles.sr)}>{message}</span>
    </span>
  )
}
