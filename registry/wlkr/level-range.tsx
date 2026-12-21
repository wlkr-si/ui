"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, radius, space, text, weight, z } from "./tokens.stylex"

export type LevelRangeValue = { min: string; max: string }
export type LevelRangeProps = Omit<React.ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "role" | "style"> & {
  label: string
  levels: readonly string[]
  value?: LevelRangeValue
  defaultValue?: LevelRangeValue
  onValueChange?: (value: LevelRangeValue) => void
  minLabel?: string
  maxLabel?: string
  disabled?: boolean
  xstyle?: LayoutStyles
}

type End = "min" | "max"
type Span = Record<End, number>
type Point = { clientX: number; clientY: number }

const local = {
  step: "24px",
  touchStep: "36px",
  leading: 1.4,
  name: "68px",
  rest: ".25",
  tagScale: ".97",
  tagLift: "24px",
}

const TOUCH_SLOP = 4
const SLIDE_OFF = 12
const ENDS = ["min", "max"] as const

const styles = stylex.create({
  root: { position: "relative", minWidth: 0, fontFamily: "inherit", textAlign: "start" },
  faded: { opacity: faded.opacity },
  words: {
    display: "grid",
    gridTemplateColumns: `minmax(${local.name}, max-content) minmax(0, max-content)`,
    columnGap: space[1],
    color: color.contentPrimary,
    fontSize: text.md,
    lineHeight: local.leading,
    whiteSpace: "nowrap",
  },
  word: { gridRow: 1, gridColumn: 1, overflow: "hidden", textOverflow: "ellipsis" },
  second: { gridColumn: 2 },
  sizer: { visibility: "hidden" },
  quiet: { color: color.contentSecondary },
  dash: { marginInlineEnd: space[1], color: color.contentSecondary },

  track: {
    WebkitTapHighlightColor: "transparent",
    position: "relative",
    display: "grid",
    maxWidth: "100%",
    height: { default: control.hXs, [media.coarse]: control.hit },
    cursor: "pointer",
    touchAction: "pan-y",
    userSelect: "none",
  },
  trackDisabled: { cursor: "not-allowed" },
  steps: (count: number) => ({
    gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
    width: { default: `calc(${count} * ${local.step})`, [media.coarse]: `calc(${count} * ${local.touchStep})` },
  }),
  bar: {
    alignSelf: "center",
    height: space[2],
    marginInlineEnd: space["0_5"],
    borderRadius: radius.xs,
    backgroundColor: { default: color.contentTertiary, [media.forcedColors]: "GrayText" },
    forcedColorAdjust: "none",
    transform: `scaleY(${local.rest})`,
  },
  barMoves: {
    transitionProperty: { default: "transform, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.instant,
    transitionTimingFunction: ease.out,
  },
  barOn: { backgroundColor: { default: color.contentPrimary, [media.forcedColors]: "Highlight" }, transform: "none" },
  barNext: { transform: "none" },
  barFocused: { outlineWidth: focus.width, outlineStyle: "solid", outlineColor: color.focusRing, outlineOffset: focus.offset },

  slider: {
    appearance: "none",
    position: "absolute",
    insetBlock: 0,
    width: "50%",
    height: "100%",
    margin: 0,
    padding: 0,
    opacity: 0,
    pointerEvents: "none",
  },
  sliderMin: { insetInlineStart: 0 },
  sliderMax: { insetInlineEnd: 0 },

  tag: {
    position: "absolute",
    bottom: `calc(100% + ${local.tagLift})`,
    zIndex: z.overlay,
    paddingBlock: space[1],
    paddingInline: control.pxXs,
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: local.leading,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    transform: { default: "translateX(-50%)", ":dir(rtl)": "translateX(50%)" },
    transformOrigin: "bottom",
    opacity: { default: 1, "@starting-style": 0 },
    scale: { default: "1", "@starting-style": { default: local.tagScale, [media.reducedMotion]: "1" } },
    transitionProperty: "opacity, scale",
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  tagAt: (start: string) => ({ insetInlineStart: start }),
})

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high)
const same = (a: Span, b: Span) => a.min === b.min && a.max === b.max

function moveEnd(span: Span, end: End, index: number, last: number): Span {
  return end === "min" ? { min: clamp(index, 0, span.max), max: span.max } : { min: span.min, max: clamp(index, span.min, last) }
}

function nearestEnd(span: Span, at: number): End | null {
  if (span.min === span.max && Math.round(at) === span.min) return null
  return at < span.min || (at <= span.max && at - span.min < span.max - at) ? "min" : "max"
}

function toSpan(levels: readonly string[], value: LevelRangeValue | undefined): Span {
  const last = Math.max(levels.length - 1, 0)
  const min = value ? levels.indexOf(value.min) : 0
  const max = value ? levels.indexOf(value.max) : last
  const low = min < 0 ? 0 : min
  const high = max < 0 ? last : max
  return { min: Math.min(low, high), max: Math.max(low, high) }
}

export function LevelRange({
  label, levels, value, defaultValue, onValueChange, minLabel = "Lowest", maxLabel = "Highest", disabled = false,
  className, xstyle, ...props
}: LevelRangeProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const span = toSpan(levels, value ?? inner)
  const last = levels.length - 1
  const track = React.useRef<HTMLDivElement>(null)
  const inputs = { min: React.useRef<HTMLInputElement>(null), max: React.useRef<HTMLInputElement>(null) }
  const hold = React.useRef<{ pointer: number; start: Point; touch: boolean; live: boolean; before: Span; now: Span; end: End | null } | null>(null)
  const grabbing = React.useRef(false)
  const [focused, setFocused] = React.useState<End | null>(null)
  const [byPointer, setByPointer] = React.useState(false)
  const [held, setHeld] = React.useState<{ end: End | null; touch: boolean } | null>(null)
  const [aimed, setAimed] = React.useState<{ end: End | null; index: number; touch: boolean } | null>(null)

  function change(next: Span) {
    const named = { min: levels[next.min], max: levels[next.max] }
    if (value === undefined) setInner(named)
    onValueChange?.(named)
  }

  function place(point: Point) {
    const element = track.current!
    const box = element.getBoundingClientRect()
    const across = getComputedStyle(element).direction === "rtl" ? box.right - point.clientX : point.clientX - box.left
    return clamp(across / box.width * levels.length - .5, 0, last)
  }

  function aim(point: Point, touch: boolean) {
    const at = place(point)
    const next = { end: nearestEnd(span, at), index: Math.round(at), touch }
    setAimed(before => before && before.end === next.end && before.index === next.index && before.touch === touch ? before : next)
  }

  function grab(end: End, touch: boolean) {
    setByPointer(true)
    if (touch) return
    grabbing.current = true
    inputs[end].current?.focus({ preventScroll: true })
    grabbing.current = false
  }

  function press(current: NonNullable<typeof hold.current>) {
    const at = place(current.start)
    const end = nearestEnd(span, at)
    current.live = true
    current.before = span
    current.end = end
    current.now = end ? moveEnd(span, end, Math.round(at), last) : span
    setAimed(null)
    setHeld({ end, touch: current.touch })
    grab(end ?? "max", current.touch)
    if (!same(current.now, span)) change(current.now)
  }

  function follow(current: NonNullable<typeof hold.current>, point: Point) {
    const at = place(point)
    if (!current.end) {
      if (Math.abs(at - current.now.min) <= .5) return
      current.end = at < current.now.min ? "min" : "max"
      setHeld({ end: current.end, touch: current.touch })
      grab(current.end, current.touch)
    }
    const next = moveEnd(current.now, current.end, Math.round(at), last)
    if (same(next, current.now)) return
    current.now = next
    change(next)
  }

  const handlers: Pick<React.ComponentProps<"div">, "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel" | "onPointerLeave"> = {
    onPointerDown(event) {
      if (event.button !== 0 || hold.current) return
      event.preventDefault()
      const touch = event.pointerType === "touch"
      const start = { clientX: event.clientX, clientY: event.clientY }
      hold.current = { pointer: event.pointerId, start, touch, live: false, before: span, now: span, end: null }
      if (touch) return aim(start, true)
      event.currentTarget.setPointerCapture(event.pointerId)
      press(hold.current)
    },
    onPointerMove(event) {
      const current = hold.current
      if (!current) {
        if (event.pointerType === "mouse") aim(event, false)
        return
      }
      if (current.pointer !== event.pointerId) return
      if (!current.live) {
        const across = Math.abs(event.clientX - current.start.clientX)
        if (across < TOUCH_SLOP || across < Math.abs(event.clientY - current.start.clientY)) return
        press(current)
      }
      follow(current, event)
    },
    onPointerUp(event) {
      const current = hold.current
      if (current?.pointer !== event.pointerId) return
      hold.current = null
      setAimed(null)
      if (!current.live && Math.abs(event.clientY - current.start.clientY) <= SLIDE_OFF) press(current)
      setHeld(null)
    },
    onPointerCancel(event) {
      const current = hold.current
      if (current?.pointer !== event.pointerId) return
      hold.current = null
      setAimed(null)
      setHeld(null)
      if (current.live && !same(current.before, current.now)) change(current.before)
    },
    onPointerLeave() {
      if (!hold.current) setAimed(null)
    },
  }

  const next = aimed?.end ? moveEnd(span, aimed.end, aimed.index, last) : span
  const pending = !same(next, span)
  const ring = byPointer ? null : focused
  const active = held?.end ?? ring
  const touched = aimed?.touch ? aimed.index : held?.touch ? span[held.end ?? "max"] : null
  const within = (index: number, range: Span) => index >= range.min && index <= range.max
  const quiet = (end: End) => pending ? next[end] === span[end] : active !== null && active !== end
  const sx = stylex.props(styles.root, disabled && styles.faded, xstyle)

  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      role="group"
      aria-label={label}
      aria-disabled={disabled || undefined}
    >
      <div {...stylex.props(styles.words)} aria-hidden="true">
        {levels.map(level => <React.Fragment key={level}>
          <span {...stylex.props(styles.word, styles.sizer)}>{level}</span>
          <span {...stylex.props(styles.word, styles.second, styles.sizer)}><span {...stylex.props(styles.dash)}>–</span>{level}</span>
        </React.Fragment>)}
        <span {...stylex.props(styles.word, quiet("min") && styles.quiet)}>{levels[next.min]}</span>
        {next.min !== next.max && <span {...stylex.props(styles.word, styles.second, quiet("max") && styles.quiet)}>
          <span {...stylex.props(styles.dash)}>–</span>{levels[next.max]}
        </span>}
      </div>
      <div ref={track} {...stylex.props(styles.track, styles.steps(levels.length), disabled && styles.trackDisabled)} {...(disabled ? {} : handlers)}>
        {levels.map((level, index) => <span key={level} {...stylex.props(
          styles.bar,
          byPointer && styles.barMoves,
          within(index, span) && within(index, next) && styles.barOn,
          within(index, span) !== within(index, next) && styles.barNext,
          ring && index === span[ring] && styles.barFocused,
        )} />)}
        {ENDS.map(end => <input
          key={end}
          ref={inputs[end]}
          type="range"
          aria-label={end === "min" ? minLabel : maxLabel}
          aria-valuetext={levels[span[end]]}
          min={end === "min" ? 0 : span.min}
          max={end === "min" ? span.max : last}
          step={1}
          value={span[end]}
          disabled={disabled}
          onChange={event => change(moveEnd(span, end, event.currentTarget.valueAsNumber, last))}
          onKeyDown={() => setByPointer(false)}
          onFocus={() => {
            setFocused(end)
            if (!grabbing.current) setByPointer(false)
          }}
          onBlur={() => setFocused(null)}
          {...stylex.props(styles.slider, end === "min" ? styles.sliderMin : styles.sliderMax)}
        />)}
        {touched !== null && <span {...stylex.props(styles.tag, styles.tagAt(`${(touched + .5) / levels.length * 100}%`))} aria-hidden="true">{levels[touched]}</span>}
      </div>
    </div>
  )
}
