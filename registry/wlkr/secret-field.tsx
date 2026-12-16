"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Eye, EyeOff } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, duration, focus, font, media, radius, space, text } from "./tokens.stylex"

export type SecretFieldProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "onCopy" | "style"> & {
  /** The secret. While masked only its length and visible tail are in the page. */
  value: string
  /** Visible label above the value, e.g. "Secret key". Also names the controls. */
  label: string
  /** Characters left readable at the end while masked, 0–8. Never more than half the value. */
  visibleEnd?: number
  /** Milliseconds before it masks itself again, 1000–600000. `null` stays revealed until toggled. */
  revealFor?: number | null
  /** Runs after the value reaches the clipboard. */
  onCopy?: () => void
  /** Runs when the value is revealed. */
  onReveal?: () => void
  /** Where the field sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Which ends of a long value are scrolled out of view, and so fade. */
type Edge = "none" | "start" | "end" | "both"

/** Values only SecretField has. Everything else comes from the tokens. Mask images are passed as template strings
 *  below, because the StyleX lint only reads literals for them. */
const local = {
  labelLine: "20px",
  valueLine: "20px",
  scrollBottom: "11px",
  ringOffset: "3px",
  block: "5px",
  drainDrop: "-1px",
  drainLine: "2px",
  /** A square touch target for each button. */
  target: "44px",
  /** The fade across the last 12px of a scrolled-out end, in three steps. */
  fadeRight: "linear-gradient(to left,#0000 0 4px,#0006 4px 8px,#000b 8px 12px,#000 12px)",
  fadeLeft: "linear-gradient(to right,#0000 0 4px,#0006 4px 8px,#000b 8px 12px,#000 12px)",
  glyphOrigin: "12px 12px",
}

const drain = stylex.keyframes({
  from: { transform: "scaleX(1)" },
  to: { transform: "scaleX(0)" },
})

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: space[1], width: "100%", minWidth: 0, color: color.contentPrimary },
  label: { fontSize: text.md, lineHeight: local.labelLine, color: color.contentSecondary },
  row: { display: "flex", alignItems: "center", gap: space["0_5"], minWidth: 0 },
  box: { position: "relative", flex: "1 1 auto", minWidth: 0, contain: "inline-size", marginRight: space["1_5"] },
  scroll: {
    overflowX: "auto",
    overflowY: "hidden",
    scrollbarWidth: "none",
    paddingTop: space[3],
    paddingInline: 0,
    paddingBottom: local.scrollBottom,
    font: `${text.md}/${local.valueLine} ${font.mono}`,
    fontVariantLigatures: "none",
    whiteSpace: "pre",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringOffset },
    "::-webkit-scrollbar": { display: "none" },
  },
  fadeEnd: { WebkitMaskImage: `${local.fadeRight}`, maskImage: `${local.fadeRight}` },
  fadeStart: { WebkitMaskImage: `${local.fadeLeft}`, maskImage: `${local.fadeLeft}` },
  fadeBoth: {
    WebkitMaskImage: `${local.fadeRight},${local.fadeLeft}`,
    // eslint-disable-next-line @stylexjs/valid-styles -- the prefixed composite older WebKit needs: valid CSS the rule's list does not cover
    WebkitMaskComposite: "source-in",
    maskImage: `${local.fadeRight},${local.fadeLeft}`,
    maskComposite: "intersect",
  },
  value: { display: "inline-block" },
  cell: { position: "relative", display: "inline-block", width: "1ch", height: local.valueLine, textAlign: "center", verticalAlign: "top" },
  block: {
    "::before": {
      content: "''",
      position: "absolute",
      inset: 0,
      margin: "auto",
      width: local.block,
      height: local.block,
      backgroundColor: color.contentSecondary,
    },
  },
  noise: { color: color.contentSecondary },
  /** The line under a revealed value that shortens until it masks again. */
  drain: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: local.drainDrop,
    height: local.drainLine,
    backgroundColor: color.brand,
    transformOrigin: "0 50%",
    animationName: drain,
    animationDuration: "1s",
    animationTimingFunction: { default: "steps(48,end)", [media.reducedMotion]: "linear" },
    animationFillMode: "forwards",
    pointerEvents: "none",
  },
  drainFor: (time: string) => ({ animationDuration: time }),
  button: {
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    width: local.target,
    height: local.target,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.xs,
    backgroundColor: "transparent",
    backgroundImage: "none",
    color: "inherit",
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringOffset },
  },
  buttonLive: {
    backgroundColor: { default: "transparent", "@media (hover: hover)": { default: "transparent", ":hover": color.fillSecondary } },
  },
  buttonDisabled: { cursor: "not-allowed", opacity: 0.5 },
  icon: { width: control.iconMd, height: control.iconMd, overflow: "visible" },
  glyph: {
    transformOrigin: local.glyphOrigin,
    transitionProperty: { default: "opacity, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: "ease",
  },
  glyphHidden: { opacity: 0, transform: "scale(.65) rotate(-12deg)" },
  success: { color: color.success },
  error: { color: color.danger },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const edgeStyle = { none: null, start: styles.fadeStart, end: styles.fadeEnd, both: styles.fadeBoth } as const

const NOISE = "01"
const REVEAL_MS = 500
const HIDE_MS = 300
const TICK_MS = 50

type View = { progress: number; moving: boolean; tick: number }

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}
const noise = (index: number, tick: number) => {
  const mixed = Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(tick + 7, 0x85ebca6b)
  return NOISE[((mixed ^ (mixed >>> 15)) >>> 0) % NOISE.length]
}
const lower = (text: string) => /^[A-Z][a-z]/.test(text) ? text[0].toLowerCase() + text.slice(1) : text

/** An API key or token, masked as blocks. Reveal decodes it for a while; Copy never shows it. */
export function SecretField({ value, label, visibleEnd = 4, revealFor = 10000, onCopy, onReveal, className, xstyle, ...props }: SecretFieldProps) {
  const characters = React.useMemo(() => Array.from(typeof value === "string" ? value : ""), [value])
  const name = typeof label === "string" && label.trim() ? label.trim() : "Secret"
  const tail = Math.min(Math.round(clamp(visibleEnd, 0, 8, 4)), Math.floor(characters.length / 2))
  const masked = characters.length - tail
  const hideAfter = revealFor === null ? null : clamp(revealFor, 1000, 600000, 10000)
  const [revealed, setRevealed] = React.useState(false)
  const [view, setView] = React.useState<View>({ progress: 0, moving: false, tick: 0 })
  const [round, setRound] = React.useState(0)
  const [copy, setCopy] = React.useState<"idle" | "copying" | "copied" | "error">("idle")
  const [message, setMessage] = React.useState("")
  const progress = React.useRef(0)
  const frame = React.useRef(0)
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const copyTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const locked = React.useRef(false)
  const mounted = React.useRef(true)
  const scroller = React.useRef<HTMLDivElement>(null)
  const [edge, setEdge] = React.useState<Edge>("none")

  React.useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      cancelAnimationFrame(frame.current)
      if (hideTimer.current) clearTimeout(hideTimer.current)
      if (copyTimer.current) clearTimeout(copyTimer.current)
    }
  }, [])

  React.useEffect(() => {
    const element = scroller.current
    if (!element) return
    const update = () => {
      const overflow = element.scrollWidth - element.clientWidth
      const start = element.scrollLeft > 1
      const end = element.scrollLeft < overflow - 1
      setEdge(start && end ? "both" : start ? "start" : end ? "end" : "none")
      if (overflow > 1) element.setAttribute("tabindex", "0")
      else element.removeAttribute("tabindex")
    }
    element.scrollLeft = element.scrollWidth
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    if (element.firstElementChild) observer.observe(element.firstElementChild)
    element.addEventListener("scroll", update, { passive: true })
    return () => { observer.disconnect(); element.removeEventListener("scroll", update) }
  }, [characters.length])

  function move(target: 0 | 1) {
    cancelAnimationFrame(frame.current)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) {
      progress.current = target
      setView({ progress: target, moving: false, tick: 0 })
      return
    }
    const span = target ? REVEAL_MS : HIDE_MS
    let start = 0
    let last = 0
    const step = (time: number) => {
      if (!start) { start = time; last = time }
      const next = clamp(progress.current + (target ? 1 : -1) * (time - last) / span, 0, 1, target)
      last = time
      progress.current = next
      setView({ progress: next, moving: next !== target, tick: Math.floor((time - start) / TICK_MS) })
      frame.current = next === target ? 0 : requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  function conceal() {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = null
    setRevealed(false)
    setMessage("Hidden")
    scroller.current?.scrollTo({ left: scroller.current.scrollWidth })
    move(0)
  }

  function reveal() {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setRevealed(true)
    setRound(count => count + 1)
    setMessage("Revealed")
    scroller.current?.scrollTo({ left: 0 })
    move(1)
    if (hideAfter !== null) hideTimer.current = setTimeout(conceal, hideAfter)
    onReveal?.()
  }

  const leave = React.useEffectEvent(() => { if (document.hidden && revealed) conceal() })
  React.useEffect(() => {
    const listener = () => leave()
    document.addEventListener("visibilitychange", listener)
    return () => document.removeEventListener("visibilitychange", listener)
  }, [])

  async function copyValue() {
    if (locked.current) return
    locked.current = true
    if (copyTimer.current) clearTimeout(copyTimer.current)
    setCopy("copying")
    try {
      await navigator.clipboard.writeText(characters.join(""))
      if (!mounted.current) return
      setCopy("copied")
      setMessage("Copied to clipboard")
      copyTimer.current = setTimeout(() => setCopy("idle"), 2000)
      onCopy?.()
    } catch {
      if (mounted.current) { setCopy("error"); setMessage("Copy failed") }
    } finally { locked.current = false }
  }

  const front = Math.max(3, Math.round(masked / 5))
  const resolved = view.progress * masked
  const tailText = characters.slice(masked).join("")
  const subject = lower(name)
  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <span {...stylex.props(styles.label)} aria-hidden="true">{name}</span>
      <div {...stylex.props(styles.row)}>
        <div {...stylex.props(styles.box)}>
          <div ref={scroller} {...stylex.props(styles.scroll, edgeStyle[edge])} role="group" aria-label={revealed ? name : `${name}, hidden${tail ? `, ends in ${tailText}` : ""}`}>
            <span {...stylex.props(styles.value)} aria-hidden="true">{characters.map((character, index) => {
              if (index >= masked || index < resolved) return <span {...stylex.props(styles.cell)} key={index}>{character}</span>
              const state = view.moving && index < resolved + front ? "noise" : "block"
              return <span {...stylex.props(styles.cell, state === "noise" ? styles.noise : styles.block)} key={index}>{state === "noise" ? noise(index, view.tick) : null}</span>
            })}</span>
            {revealed && <span {...stylex.props(styles.sr)}>{characters.join("")}</span>}
          </div>
          {revealed && hideAfter !== null && <span key={round} {...stylex.props(styles.drain, styles.drainFor(`${hideAfter}ms`))} aria-hidden="true" />}
        </div>
        <button type="button" {...stylex.props(styles.button, masked === 0 ? styles.buttonDisabled : styles.buttonLive)} aria-pressed={revealed} aria-label={`${revealed ? "Hide" : "Reveal"} ${subject}`} disabled={masked === 0} onClick={revealed ? conceal : reveal}>
          {revealed ? <EyeOff aria-hidden="true" {...stylex.props(styles.icon)} /> : <Eye aria-hidden="true" {...stylex.props(styles.icon)} />}
        </button>
        <button type="button" {...stylex.props(styles.button, characters.length === 0 ? styles.buttonDisabled : styles.buttonLive)} aria-label={`Copy ${subject}`} disabled={characters.length === 0} onClick={copyValue}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...stylex.props(styles.icon)}>
            <g {...stylex.props(styles.glyph, !(copy === "idle" || copy === "copying") && styles.glyphHidden)}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></g>
            <g {...stylex.props(styles.glyph, styles.success, copy !== "copied" && styles.glyphHidden)}><path d="m5 12 4 4L19 6" /></g>
            <g {...stylex.props(styles.glyph, styles.error, copy !== "error" && styles.glyphHidden)}><path d="m6 6 12 12M18 6 6 18" /></g>
          </svg>
        </button>
      </div>
      <span role="status" {...stylex.props(styles.sr)}>{message}</span>
    </div>
  )
}
