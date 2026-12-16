"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media } from "./tokens.stylex"

export type MarkerProps = Omit<React.HTMLAttributes<HTMLElement>, "children" | "style"> & {
  /** Inline content: a few words inside a sentence. */
  children: React.ReactNode
  variant?: "highlight" | "underline" | "strike"
  tone?: "brand" | "ink"
  /** Milliseconds for the draw, 120–3000. */
  duration?: number
  /** Milliseconds to wait before drawing, 0–10000. */
  delay?: number
  /** Discrete steps in the draw, 2–60. Fewer steps look chunkier. */
  steps?: number
  /** "view" draws once at 60% visible, "mount" draws at once, "hover" follows hover and focus of the nearest link or button. */
  trigger?: "view" | "mount" | "hover"
  /** Controlled: overrides the trigger when set. */
  drawn?: boolean
  /** Where the mark sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only Marker has. Everything else comes from the tokens. */
const local = {
  /** A highlight reaches a little past its words on every side. */
  padBlock: ".06em",
  padInline: ".12em",
  bleed: "-.12em",
  underline: ".14em",
  /** The underline sits just above the bottom of the line box. */
  underlineLift: ".04em",
  strike: ".1em",
  strikeAt: "58%",
}

/** Holds the text colour until the highlight is half drawn, then lets it switch. */
const hold = stylex.keyframes({ from: { color: "inherit" } })

const styles = stylex.create({
  root: {
    color: "inherit",
    backgroundColor: "transparent",
    backgroundRepeat: "no-repeat",
    // eslint-disable-next-line @stylexjs/valid-styles -- Safari still needs the prefix to draw each wrapped line its own mark
    WebkitBoxDecorationBreak: "clone",
    boxDecorationBreak: "clone",
    transitionProperty: { default: "background-size", [media.reducedMotion]: "none" },
  },
  timing: (duration: string, steps: string) => ({ transitionDuration: duration, transitionTimingFunction: steps }),
  delay: (delay: string) => ({ transitionDelay: delay }),
  brand: { backgroundImage: `linear-gradient(${color.brand}, ${color.brand})` },
  ink: { backgroundImage: `linear-gradient(${color.contentPrimary}, ${color.contentPrimary})` },
  highlight: {
    paddingBlock: local.padBlock,
    paddingInline: local.padInline,
    marginBlock: 0,
    marginInline: local.bleed,
    backgroundPosition: "0 0",
    backgroundSize: "0% 100%",
  },
  highlightDrawn: { backgroundSize: "100% 100%" },
  underline: {
    backgroundPosition: `0 calc(100% - ${local.underlineLift})`,
    backgroundSize: `0% ${local.underline}`,
  },
  underlineDrawn: { backgroundSize: `100% ${local.underline}` },
  strike: {
    backgroundPosition: `0 ${local.strikeAt}`,
    backgroundSize: `0% ${local.strike}`,
  },
  strikeDrawn: { backgroundSize: `100% ${local.strike}` },
  /** Text on a drawn highlight takes a contrasting colour, halfway through the draw. */
  onBrand: { color: color.brandInk },
  onInk: { color: color.surfacePage },
  holding: {
    animationName: { default: hold, [media.reducedMotion]: "none" },
    animationTimingFunction: "step-end",
  },
  holdFor: (duration: string) => ({ animationDuration: duration }),
})

const variantStyle = { highlight: styles.highlight, underline: styles.underline, strike: styles.strike } as const
const drawnStyle = { highlight: styles.highlightDrawn, underline: styles.underlineDrawn, strike: styles.strikeDrawn } as const
const clamp = (value: number | undefined, min: number, max: number, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback

/** Inline emphasis that draws a highlight, underline or strike through its words in pixel steps. Follows line breaks. */
export function Marker({ children, variant = "highlight", tone = "brand", duration, delay, steps, trigger = "view", drawn, className, xstyle, ...props }: MarkerProps) {
  const root = React.useRef<HTMLElement | null>(null)
  const [triggered, setTriggered] = React.useState(false)
  const controlled = typeof drawn === "boolean"
  const kind = variant === "underline" || variant === "strike" ? variant : "highlight"

  React.useEffect(() => {
    const element = root.current
    if (controlled || !element) return
    if (trigger === "mount") {
      const frame = requestAnimationFrame(() => setTriggered(true))
      return () => cancelAnimationFrame(frame)
    }
    if (trigger === "hover") {
      const host = element.parentElement?.closest<HTMLElement>("a,button") ?? element
      let hovered = false, focused = false
      const show = () => setTriggered(hovered || focused)
      const enter = (event: PointerEvent) => { if (event.pointerType !== "touch") { hovered = true; show() } }
      const leave = () => { hovered = false; show() }
      const focusIn = () => { focused = true; show() }
      const focusOut = (event: FocusEvent) => { if (!host.contains(event.relatedTarget as Node | null)) { focused = false; show() } }
      host.addEventListener("pointerenter", enter)
      host.addEventListener("pointerleave", leave)
      host.addEventListener("focusin", focusIn)
      host.addEventListener("focusout", focusOut)
      return () => {
        host.removeEventListener("pointerenter", enter)
        host.removeEventListener("pointerleave", leave)
        host.removeEventListener("focusin", focusIn)
        host.removeEventListener("focusout", focusOut)
      }
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.intersectionRatio >= 0.6)) return
      observer.disconnect()
      setTriggered(true)
    }, { threshold: 0.6 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [controlled, trigger])

  const ms = clamp(duration, 120, 3000, 520)
  const wait = clamp(delay, 0, 10000, 0)
  const shown = controlled ? drawn : triggered
  const ink = tone === "ink"
  const sx = stylex.props(
    styles.root,
    styles.timing(`${ms}ms`, `steps(${Math.round(clamp(steps, 2, 60, 12))}, jump-end)`),
    ink ? styles.ink : styles.brand,
    variantStyle[kind],
    shown && drawnStyle[kind],
    shown && styles.delay(`${wait}ms`),
    shown && kind === "highlight" && (ink ? styles.onInk : styles.onBrand),
    shown && kind === "highlight" && styles.holding,
    shown && kind === "highlight" && styles.holdFor(`calc(${wait}ms + ${ms}ms / 2)`),
    xstyle,
  )
  const setRoot = React.useCallback((node: HTMLElement | null) => { root.current = node }, [])
  const Tag = kind === "highlight" ? "mark" : "span"
  return <Tag ref={setRoot} {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    {children}
  </Tag>
}
