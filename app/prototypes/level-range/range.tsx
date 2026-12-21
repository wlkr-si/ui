"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { color, control, duration, ease, media, radius, space, text, weight, z } from "../../../registry/wlkr/tokens.stylex"

export type End = "min" | "max"
export type Range = { min: number; max: number }
export type LevelRangeProps = { name: string; levels: string[]; value: Range; onChange: (value: Range) => void }

export const ENDS = ["min", "max"] as const
export const END_NAME = { min: "Lowest effort", max: "Highest effort" } as const

const SLOP = 4
const SLIDE_OFF = 12

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high)
export const same = (a: Range, b: Range) => a.min === b.min && a.max === b.max

export function moveEnd(range: Range, end: End, index: number, count: number): Range {
  return end === "min" ? { min: clamp(index, 0, range.max), max: range.max } : { min: range.min, max: clamp(index, range.min, count - 1) }
}

export function nearestEnd(range: Range, at: number): End | null {
  if (range.min === range.max && Math.round(at) === range.min) return null
  return at < range.min || (at <= range.max && at - range.min < range.max - at) ? "min" : "max"
}

const local = { half: "50%", words: "20px", leading: 1.4, scale: ".97" }

const styles = stylex.create({
  slider: {
    appearance: "none",
    position: "absolute",
    insetBlock: 0,
    width: local.half,
    height: "100%",
    margin: 0,
    padding: 0,
    opacity: 0,
    pointerEvents: "none",
  },
  min: { insetInlineStart: 0 },
  max: { insetInlineEnd: 0 },
  tag: {
    position: "absolute",
    bottom: `calc(100% + ${local.words} + ${space[1]})`,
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
    transform: "translateX(-50%)",
    transformOrigin: "bottom",
    opacity: { default: 1, "@starting-style": 0 },
    scale: { default: "1", "@starting-style": { default: local.scale, [media.reducedMotion]: "1" } },
    transitionProperty: "opacity, scale",
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  at: (left: string) => ({ left }),
})

export function Tag({ left, children }: { left: string; children: React.ReactNode }) {
  return <span aria-hidden="true" {...stylex.props(styles.tag, styles.at(left))}>{children}</span>
}

export function useEnds({ levels, value, onChange }: LevelRangeProps) {
  const min = React.useRef<HTMLInputElement>(null)
  const max = React.useRef<HTMLInputElement>(null)
  const grabbing = React.useRef(false)
  const [focused, setFocused] = React.useState<End | null>(null)
  const [byPointer, setByPointer] = React.useState(false)

  const sliders = ENDS.map(end => (
    <input
      key={end}
      ref={end === "min" ? min : max}
      type="range"
      aria-label={END_NAME[end]}
      aria-valuetext={levels[value[end]]}
      min={end === "min" ? 0 : value.min}
      max={end === "min" ? value.max : levels.length - 1}
      step={1}
      value={value[end]}
      onChange={event => onChange(moveEnd(value, end, event.currentTarget.valueAsNumber, levels.length))}
      onKeyDown={() => setByPointer(false)}
      onFocus={() => {
        setFocused(end)
        if (!grabbing.current) setByPointer(false)
      }}
      onBlur={() => setFocused(null)}
      {...stylex.props(styles.slider, styles[end])}
    />
  ))

  function grab(end: End, touch: boolean) {
    setByPointer(true)
    if (touch) return
    grabbing.current = true
    ;(end === "min" ? min : max).current?.focus({ preventScroll: true })
    grabbing.current = false
  }

  return { sliders, grab, hush: () => setByPointer(true), ring: byPointer ? null : focused, animate: byPointer }
}

export type Point = { clientX: number; clientY: number }

export function usePress({ aim, press, move, release, cancel }: {
  aim?: (point: Point | null, touch: boolean) => void
  press: (point: Point, touch: boolean) => void
  move: (point: Point) => void
  release: (point: Point) => void
  cancel: () => void
}) {
  const held = React.useRef<{ id: number; start: Point; live: boolean } | null>(null)

  return {
    onPointerDown(event: React.PointerEvent<HTMLElement>) {
      if (event.button !== 0 || held.current) return
      event.preventDefault()
      const touch = event.pointerType === "touch"
      const start = { clientX: event.clientX, clientY: event.clientY }
      held.current = { id: event.pointerId, start, live: !touch }
      if (touch) return aim?.(start, true)
      event.currentTarget.setPointerCapture(event.pointerId)
      aim?.(null, false)
      press(start, false)
    },
    onPointerMove(event: React.PointerEvent<HTMLElement>) {
      const hold = held.current
      if (!hold) {
        if (event.pointerType === "mouse") aim?.(event, false)
        return
      }
      if (hold.id !== event.pointerId) return
      if (!hold.live) {
        const across = Math.abs(event.clientX - hold.start.clientX)
        if (across < SLOP || across < Math.abs(event.clientY - hold.start.clientY)) return
        hold.live = true
        aim?.(null, true)
        press(hold.start, true)
      }
      move(event)
    },
    onPointerUp(event: React.PointerEvent<HTMLElement>) {
      const hold = held.current
      if (hold?.id !== event.pointerId) return
      held.current = null
      if (!hold.live) {
        aim?.(null, true)
        if (Math.abs(event.clientY - hold.start.clientY) > SLIDE_OFF) return
        press(hold.start, true)
      }
      release(event)
    },
    onPointerCancel(event: React.PointerEvent<HTMLElement>) {
      const hold = held.current
      if (hold?.id !== event.pointerId) return
      held.current = null
      aim?.(null, true)
      if (hold.live) cancel()
    },
    onPointerLeave() {
      if (!held.current) aim?.(null, false)
    },
  }
}

export function useSlide(props: LevelRangeProps, { position, slack, keepGrip = false, follow, settle }: {
  position: (point: Point) => number
  slack: number
  keepGrip?: boolean
  follow?: (range: Range) => void
  settle?: () => void
}) {
  const { levels, value, onChange } = props
  const count = levels.length
  const ends = useEnds(props)
  const drag = React.useRef<{ before: Range; now: Range; end: End | null; grip: number; touch: boolean } | null>(null)
  const [held, setHeld] = React.useState<{ end: End | null; touch: boolean } | null>(null)
  const [aimed, setAimed] = React.useState<{ end: End | null; index: number; touch: boolean } | null>(null)
  const place = (point: Point) => clamp(position(point), 0, count - 1)

  function finish() {
    drag.current = null
    setHeld(null)
    settle?.()
  }

  const handlers = usePress({
    aim(point, touch) {
      if (!point) return setAimed(null)
      const at = place(point)
      const next = { end: nearestEnd(value, at), index: Math.round(at), touch }
      setAimed(last => last && last.end === next.end && last.index === next.index && last.touch === touch ? last : next)
    },
    press(point, touch) {
      const at = place(point)
      const end = nearestEnd(value, at)
      const now = end ? moveEnd(value, end, Math.round(at), count) : value
      drag.current = { before: value, now, end, grip: keepGrip ? at - now[end ?? "max"] : 0, touch }
      setHeld({ end, touch })
      ends.grab(end ?? "max", touch)
      if (!same(now, value)) onChange(now)
    },
    move(point) {
      const current = drag.current
      if (!current) return
      const at = clamp(position(point) - current.grip, 0, count - 1)
      if (!current.end) {
        if (Math.abs(at - current.now.min) <= slack) return
        current.end = at < current.now.min ? "min" : "max"
        setHeld({ end: current.end, touch: current.touch })
        ends.grab(current.end, current.touch)
      }
      const { end, now } = current
      const stopped = end === "min" ? Math.min(at, now.max) : Math.max(at, now.min)
      follow?.({ ...now, [end]: stopped })
      const next = moveEnd(now, end, Math.round(stopped), count)
      if (same(next, now)) return
      current.now = next
      onChange(next)
    },
    release: finish,
    cancel() {
      const current = drag.current
      if (current && !same(current.before, current.now)) onChange(current.before)
      finish()
    },
  })

  const preview = aimed?.end ? moveEnd(value, aimed.end, aimed.index, count) : value
  const touched = aimed?.touch ? aimed.index : held?.touch ? value[held.end ?? "max"] : null
  return { ...ends, handlers, preview, held, aimed, touched, active: held?.end ?? ends.ring }
}
