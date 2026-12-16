"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media } from "./tokens.stylex"

type Tone = "ink" | "brand"

export type SegmentDisplayProps = Omit<React.ComponentPropsWithoutRef<"svg">, "children" | "style"> & {
  value: string | number
  /** Glyph height in px. Width follows. */
  height?: number
  tone?: Tone
  /** Show unlit segments as a faint ghost. */
  ghost?: boolean
  /** Left-pad with blank glyphs to this many characters. */
  pad?: number
  /** Accessible text. Defaults to the value. */
  label?: string
  /** Blink ":" cells once a second. */
  blink?: boolean
  /** Where the readout sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type SegmentClockProps = Omit<SegmentDisplayProps, "value" | "blink" | "pad"> & {
  seconds?: boolean
  hour12?: boolean
}

// Glyph grid in viewBox units: 24 wide, 40 tall, 4 thick segments.
const GH = 40
const GW = 24
const GAP = 6
const NARROW = 4
const SEGMENTS: [number, number, number, number][] = [
  [5, 0, 14, 4], // a
  [20, 5, 4, 13], // b
  [20, 22, 4, 13], // c
  [5, 36, 14, 4], // d
  [0, 22, 4, 13], // e
  [0, 5, 4, 13], // f
  [5, 18, 14, 4], // g
]

const GLYPHS: Record<string, string> = {
  "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg", "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg",
  "-": "g", " ": "", A: "abcefg", b: "cdefg", C: "adef", d: "bcdeg", E: "adefg", F: "aefg", H: "bcefg", L: "def", P: "abefg", U: "bcdef", o: "cdeg", r: "eg", n: "ceg",
}

function segmentsFor(char: string): string {
  if (char in GLYPHS) return GLYPHS[char]
  const upper = char.toUpperCase()
  if (upper in GLYPHS) return GLYPHS[upper]
  const lower = char.toLowerCase()
  return GLYPHS[lower] ?? ""
}

/** Values only SegmentDisplay has. Everything else comes from the tokens. */
const local = {
  ghost: 0.1,
  /** Segments switch in two hard steps rather than fading. */
  switch: "80ms",
  blink: "1s",
}

/** On for the first half of each second, ghosted for the second. */
const blink = stylex.keyframes({
  "0%": { opacity: 1 },
  "49.9%": { opacity: 1 },
  "50%": { opacity: local.ghost },
  "100%": { opacity: local.ghost },
})

const styles = stylex.create({
  root: {
    display: "inline-block",
    maxWidth: "100%",
    height: "auto",
    verticalAlign: "middle",
    color: color.contentPrimary,
    overflow: "visible",
  },
  brand: { color: color.brand },
  segment: {
    fill: "currentColor",
    opacity: 0,
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.switch,
    transitionTimingFunction: "steps(2, end)",
  },
  /** Unlit segments stay faintly there, in the text colour whatever the tone. */
  ghost: { fill: color.contentPrimary, opacity: local.ghost },
  lit: { fill: "currentColor", opacity: 1 },
  blink: {
    animationName: { default: blink, [media.reducedMotion]: "none" },
    animationDuration: local.blink,
    animationTimingFunction: "steps(1, end)",
    animationIterationCount: "infinite",
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A seven-segment readout. One square-ended glyph per character. */
export function SegmentDisplay({ value, height = 48, tone = "ink", ghost = true, pad, label, blink = false, className, xstyle, ...props }: SegmentDisplayProps) {
  const raw = String(value)
  const text = pad && pad > raw.length ? raw.padStart(pad, " ") : raw
  const chars = Array.from(text)
  const lit = [styles.segment, styles.lit]
  const unlit = [styles.segment, ghost && styles.ghost]
  const cells: React.ReactNode[] = []
  let x = 0
  chars.forEach((char, i) => {
    if (char === ":" || char === ".") {
      const dots = char === ":" ? [12, 24] : [36]
      cells.push(
        <g key={i} {...stylex.props(blink && char === ":" && styles.blink)}>
          {dots.map(y => <rect key={y} {...stylex.props(lit)} x={x} y={y} width={NARROW} height={NARROW} />)}
        </g>,
      )
      x += NARROW + GAP
      return
    }
    const on = segmentsFor(char)
    cells.push(
      <g key={i}>
        {SEGMENTS.map(([sx, sy, w, h], s) => (
          <rect key={s} {...stylex.props(on.includes("abcdefg"[s]) ? lit : unlit)} x={x + sx} y={sy} width={w} height={h} />
        ))}
      </g>,
    )
    x += GW + GAP
  })
  const units = Math.max(x - GAP, 1)
  const h = Math.max(1, Math.round(height))
  const width = Math.round((units * h) / GH)
  return (
    <svg
      {...props}
      role="img"
      aria-label={label ?? raw}
      {...withClass(stylex.props(styles.root, tone === "brand" && styles.brand, xstyle), className)}
      viewBox={`0 0 ${units} ${GH}`}
      width={width}
      height={h}
      shapeRendering="crispEdges"
    >
      {cells}
    </svg>
  )
}

const two = (n: number) => String(n).padStart(2, "0")

function formatTime(date: Date, seconds: boolean, hour12: boolean): string {
  const hours = date.getHours()
  const hh = hour12 ? String(hours % 12 || 12).padStart(2, " ") : two(hours)
  const base = `${hh}:${two(date.getMinutes())}`
  return seconds ? `${base}:${two(date.getSeconds())}` : base
}

const cache = new Map<string, { second: number; value: string }>()

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000)
  return () => window.clearInterval(id)
}

/** The current time on a segment display. The colon blinks in steps. */
export function SegmentClock({ seconds = true, hour12 = false, label, ...props }: SegmentClockProps) {
  const getSnapshot = React.useCallback(() => {
    const now = Date.now()
    const second = Math.floor(now / 1000)
    const key = `${seconds ? 1 : 0}${hour12 ? 1 : 0}`
    const hit = cache.get(key)
    if (hit && hit.second === second) return hit.value
    const value = formatTime(new Date(now), seconds, hour12)
    cache.set(key, { second, value })
    return value
  }, [seconds, hour12])
  const getServerSnapshot = React.useCallback(() => (seconds ? "--:--:--" : "--:--"), [seconds])
  const time = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return <SegmentDisplay {...props} value={time} blink label={label ?? (time.includes("-") ? "Clock" : time.trim())} />
}
