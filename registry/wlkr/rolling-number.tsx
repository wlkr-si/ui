"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type RollingNumberProps = Omit<React.ComponentProps<"span">, "children" | "style"> & {
  value: number
  /** Passed to Intl.NumberFormat, e.g. `{ style: "currency", currency: "USD" }`. */
  format?: Intl.NumberFormatOptions
  /** Fixed by default so server and client format the same way. */
  locale?: string
  /** Roll duration in milliseconds, clamped to 150–3000. */
  duration?: number
  /** Where the number sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Token = { key: string; char: string; digit: boolean; present: boolean; entering: boolean }

/** Values only RollingNumber has. Everything else comes from the tokens. */
const local = {
  /** Columns open and close on the same settling curve the wheels use. */
  soft: "cubic-bezier(.2,.7,.2,1)",
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "flex-start",
    lineHeight: 1,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum"',
  },
  /** A zero-width character on the baseline, so the number aligns with text beside it. */
  strut: { alignSelf: "baseline", width: 0 },
  column: {
    display: "inline-grid",
    userSelect: "none",
    gridTemplateColumns: "1fr",
    opacity: 1,
    transitionProperty: { default: "grid-template-columns, opacity", [media.reducedMotion]: "none" },
    transitionTimingFunction: `${local.soft}, ease`,
  },
  /** A new column grows in from nothing. */
  entering: {
    gridTemplateColumns: { default: "1fr", "@starting-style": "0fr" },
    opacity: { default: 1, "@starting-style": 0 },
  },
  leaving: { gridTemplateColumns: "0fr", opacity: 0 },
  timing: (duration: string, delay: string) => ({ transitionDuration: duration, transitionDelay: delay }),
  cell: { display: "block", minWidth: 0, height: "1em", overflowX: "clip", whiteSpace: "pre" },
  wheel: { overflow: "hidden" },
  strip: { display: "block" },
  /** Where a wheel rests on first render; the roll then writes the transform inline each frame. */
  rest: (offset: string) => ({ transform: offset }),
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}
const STRIP = "0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0"
const STAGGER = 35
const wrap = (position: number) => ((position % 10) + 10) % 10

function formatParts(value: number, locale: string, format?: Intl.NumberFormatOptions) {
  try { return new Intl.NumberFormat(locale, format).formatToParts(value) }
  catch { return new Intl.NumberFormat("en-US").formatToParts(value) }
}

/** Integer digits are keyed from the right, fraction digits from the decimal point, so existing wheels stay put. */
function tokenize(parts: Intl.NumberFormatPart[] | null): Token[] {
  if (!parts) return [{ key: "dash", char: "–", digit: false, present: true, entering: false }]
  const integers = parts.reduce((total, part) => total + (part.type === "integer" ? part.value.length : 0), 0)
  const counts: Record<string, number> = {}
  const tokens: Token[] = []
  let seen = 0, fraction = 0
  for (const part of parts) {
    if (part.type === "integer" || part.type === "fraction") {
      for (const char of part.value) tokens.push({ key: part.type === "integer" ? `i${integers - 1 - seen++}` : `f${fraction++}`, char, digit: /\d/.test(char), present: true, entering: false })
    } else {
      const key = part.type === "group" ? `g${integers - seen}` : `${part.type}${counts[part.type] = (counts[part.type] ?? -1) + 1}`
      tokens.push({ key, char: part.value, digit: false, present: true, entering: false })
    }
  }
  return tokens
}

/** Keeps departing tokens in place, collapsed, until their exit transition ends. */
function merge(previous: Token[], next: Token[]): Token[] {
  const result = next.map(token => ({ ...token, entering: !previous.some(old => old.key === token.key) }))
  let at = 0
  for (const token of previous) {
    const index = result.findIndex(item => item.present && item.key === token.key)
    if (index >= 0) at = index + 1
    else result.splice(at++, 0, { ...token, present: false, entering: false })
  }
  return result
}

function Wheel({ digit, direction, delay, duration }: { digit: number; direction: number; delay: number; duration: number }) {
  const strip = React.useRef<HTMLSpanElement>(null)
  const [resting] = React.useState(digit)
  const motion = React.useRef({ position: digit, target: digit, sign: 1, frame: 0, moving: false })
  React.useEffect(() => {
    const element = strip.current, state = motion.current
    if (!element) return
    const sign = digit !== state.target ? (direction < 0 ? -1 : 1) : state.sign
    const from = state.position
    const ahead = wrap(sign * (digit - from))
    const distance = sign * (ahead > 9.5 ? ahead - 10 : ahead)
    const place = (position: number) => { element.style.transform = `translateY(${-wrap(position)}em)` }
    state.target = digit
    state.sign = sign
    if (Math.abs(distance) < .001 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.position = digit; state.moving = false; place(digit); return
    }
    const start = performance.now() + (state.moving ? 0 : delay)
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration))
      const overshoot = .08 * Math.sign(distance) * (1 - Math.cos(2 * Math.PI * t * t)) / 2
      state.position = t < 1 ? from + distance * (1 - (1 - t) ** 5) + overshoot : digit
      state.moving = t < 1
      place(state.position)
      if (t < 1) state.frame = requestAnimationFrame(step)
    }
    state.moving = true
    state.frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(state.frame)
  }, [digit, direction, delay, duration])
  return <span {...stylex.props(styles.cell, styles.wheel)}><span ref={strip} {...stylex.props(styles.strip, styles.rest(`translateY(${-resting}em)`))}>{STRIP}</span></span>
}

/** A formatted number whose digits roll like an odometer whenever `value` changes. */
export function RollingNumber({ value, format, locale = "en-US", duration = 700, className, xstyle, ...props }: RollingNumberProps) {
  const finite = typeof value === "number" && Number.isFinite(value)
  const parts = finite ? formatParts(Object.is(value, -0) ? 0 : value, locale, format) : null
  const text = parts ? parts.map(part => part.value).join("") : "–"
  const milliseconds = Number.isFinite(duration) ? Math.max(150, Math.min(3000, duration)) : 700
  const [view, setView] = React.useState(() => ({ text, value, direction: 0, tokens: tokenize(parts) }))
  if (view.text !== text) {
    setView({ text, value, direction: finite && Number.isFinite(view.value) ? Math.sign(value - view.value) : 0, tokens: merge(view.tokens, tokenize(parts)) })
  }
  const delays = new Map<string, number>()
  let order = 0
  for (let index = view.tokens.length - 1; index >= 0; index--) {
    const token = view.tokens[index]
    if (!token.present) continue
    delays.set(token.key, Math.min(order, 10) * STAGGER)
    if (token.digit) order++
  }
  const settle = (key: string) => (event: React.TransitionEvent<HTMLSpanElement>) => {
    if (event.target === event.currentTarget && event.propertyName === "grid-template-columns") setView(current => ({ ...current, tokens: current.tokens.filter(token => token.present || token.key !== key) }))
  }
  return <span {...props} {...withClass(stylex.props(styles.root, xstyle), className)}>
    <span {...stylex.props(styles.sr)}>{text}</span>
    <span {...stylex.props(styles.strut)} aria-hidden="true">{"​"}</span>
    {view.tokens.map(token => <span key={token.key} aria-hidden="true" {...stylex.props(styles.column, token.entering && styles.entering, !token.present && styles.leaving, styles.timing(`${milliseconds}ms`, `${delays.get(token.key) ?? 0}ms`))} onTransitionEnd={token.present ? undefined : settle(token.key)}>
      {token.digit ? <Wheel digit={Number(token.char)} direction={view.direction} delay={delays.get(token.key) ?? 0} duration={milliseconds} /> : <span {...stylex.props(styles.cell)}>{token.char}</span>}
    </span>)}
  </span>
}
