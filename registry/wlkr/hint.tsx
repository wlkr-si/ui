"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, media, space, text } from "./tokens.stylex"

type Side = "top" | "bottom" | "left" | "right"

export type HintProps = Omit<React.ComponentPropsWithoutRef<"span">, "children" | "style"> & {
  /** The single trigger element the hint describes. */
  children: React.ReactNode
  /** Text shown in the hint. */
  label: React.ReactNode
  side?: Side
  /** Milliseconds before the hint opens on hover. Keyboard focus opens it at once. */
  delay?: number
  /** Key combination shown after the label in a dimmer tone. */
  shortcut?: string
  /** Controlled open state. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  /** Where the trigger and its hint sit in their layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const OPPOSITE: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" }
const GAP = 6

/** Values only Hint has. Everything else comes from the tokens. */
const local = {
  /** The label sits this far from its trigger; an invisible rim as wide bridges the gap for the pointer. */
  gap: `${GAP}px`,
  bridge: `-${GAP}px`,
  layer: 50,
  leading: "16px",
  tracking: ".02em",
  keyGap: ".75em",
  keyFade: 0.55,
  /** The wipe opens in four pixel steps. */
  steps: "steps(4, end)",
}

/** Each side sets where the wipe starts, so a flip after opening changes the edge without restarting it. */
const wipe = stylex.keyframes({ from: { clipPath: "var(--wlkr-hint-from)" }, to: { clipPath: "inset(0)" } })

const styles = stylex.create({
  root: { position: "relative", display: "inline-flex", verticalAlign: "middle" },
  label: {
    position: "absolute",
    zIndex: local.layer,
    display: "inline-flex",
    alignItems: "baseline",
    gap: local.keyGap,
    paddingBlock: space[1],
    paddingInline: space[2],
    borderRadius: 0,
    boxShadow: "none",
    backgroundColor: color.contentPrimary,
    color: color.surfacePage,
    // The app's own mono stack, which the hint has always used, rather than the WLKR one.
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontSize: text["2xs"],
    lineHeight: local.leading,
    letterSpacing: local.tracking,
    whiteSpace: "nowrap",
    pointerEvents: "auto",
    animationName: { default: wipe, [media.reducedMotion]: "none" },
    animationDuration: duration.fast,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a timing function from local
    animationTimingFunction: local.steps,
    animationFillMode: "both",
    // Keeps the hint open while the pointer crosses the gap from the trigger.
    "::before": { content: "''", position: "absolute", inset: local.bridge, zIndex: -1 },
  },
  hidden: { display: "none" },
  top: { "--wlkr-hint-from": "inset(100% 0 0 0)", bottom: `calc(100% + ${local.gap})`, left: "50%", translate: "-50% 0" },
  bottom: { "--wlkr-hint-from": "inset(0 0 100% 0)", top: `calc(100% + ${local.gap})`, left: "50%", translate: "-50% 0" },
  left: { "--wlkr-hint-from": "inset(0 0 0 100%)", right: `calc(100% + ${local.gap})`, top: "50%", translate: "0 -50%" },
  right: { "--wlkr-hint-from": "inset(0 100% 0 0)", left: `calc(100% + ${local.gap})`, top: "50%", translate: "0 -50%" },
  key: { font: "inherit", color: color.surfacePage, opacity: local.keyFade },
})

function fits(side: Side, trigger: DOMRect, w: number, h: number) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  if (side === "top") return trigger.top - h - GAP >= 0
  if (side === "bottom") return trigger.bottom + h + GAP <= vh
  if (side === "left") return trigger.left - w - GAP >= 0
  return trigger.right + w + GAP <= vw
}

/** A small ink label that names a control on hover or focus. Wipes open in pixel steps. */
export function Hint({ children, label, side = "top", delay = 300, shortcut, open, onOpenChange, disabled = false, className, xstyle, onPointerEnter, onPointerLeave, onFocus, onBlur, ...props }: HintProps) {
  const id = React.useId()
  const [inner, setInner] = React.useState(false)
  const [placement, setPlacement] = React.useState<Side>(side)
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const rootRef = React.useRef<HTMLSpanElement>(null)
  const labelRef = React.useRef<HTMLSpanElement>(null)
  const visible = !disabled && (open ?? inner)

  const setOpen = React.useCallback((next: boolean) => {
    clearTimeout(timer.current)
    setInner(next)
    onOpenChange?.(next)
  }, [onOpenChange])

  const schedule = (ms: number) => {
    clearTimeout(timer.current)
    if (ms <= 0) setOpen(true)
    else timer.current = setTimeout(() => setOpen(true), ms)
  }

  React.useEffect(() => () => clearTimeout(timer.current), [])

  React.useEffect(() => {
    if (!visible) return
    const frame = requestAnimationFrame(() => {
      const root = rootRef.current
      const tip = labelRef.current
      if (!root || !tip) return
      const rect = root.getBoundingClientRect()
      const { offsetWidth: w, offsetHeight: h } = tip
      setPlacement(fits(side, rect, w, h) || !fits(OPPOSITE[side], rect, w, h) ? side : OPPOSITE[side])
    })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("keydown", onKey)
    }
  }, [visible, side, setOpen])

  let trigger = children
  if (React.isValidElement<{ "aria-describedby"?: string }>(children)) {
    const existing = children.props["aria-describedby"]
    trigger = React.cloneElement(children, { "aria-describedby": existing ? `${existing} ${id}` : id })
  }

  const sx = stylex.props(styles.root, xstyle)
  return (
    <span
      {...props}
      ref={rootRef}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      onPointerEnter={event => { onPointerEnter?.(event); if (!disabled && event.pointerType !== "touch") schedule(delay) }}
      onPointerLeave={event => { onPointerLeave?.(event); setOpen(false) }}
      onFocus={event => {
        onFocus?.(event)
        if (disabled) return
        const target = event.target as HTMLElement
        schedule(target.matches(":focus-visible") ? 0 : delay)
      }}
      onBlur={event => {
        onBlur?.(event)
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      {trigger}
      <span ref={labelRef} id={id} role="tooltip" {...stylex.props(styles.label, styles[placement], !visible && styles.hidden)} data-side={placement} hidden={!visible}>
        <span>{label}</span>
        {shortcut && <kbd {...stylex.props(styles.key)}>{shortcut}</kbd>}
      </span>
    </span>
  )
}
