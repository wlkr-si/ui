"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { color, duration, ease, focus, media, radius, space, text } from "../../../registry/wlkr/tokens.stylex"
import { moveEnd, nearestEnd, same, useEnds, usePress, type LevelRangeProps, type Point, type Range } from "./range"

const local = { hit: "24px", touchHit: "36px", line: "20px", slop: 4 }

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexWrap: "wrap",
    marginInline: `calc(-1 * ${space[1]})`,
    marginTop: { default: `calc((${local.hit} - ${local.line}) / -2)`, [media.coarse]: `calc((${local.touchHit} - ${local.line}) / -2)` },
    fontSize: text.md,
    lineHeight: 1,
    cursor: "pointer",
    touchAction: "pan-y",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  word: {
    display: "flex",
    alignItems: "center",
    height: { default: local.hit, [media.coarse]: local.touchHit },
    paddingInline: space[1],
    whiteSpace: "nowrap",
    color: { default: color.contentTertiary, [media.hover]: { default: color.contentTertiary, ":hover": color.contentPrimary }, [media.forcedColors]: "GrayText" },
    forcedColorAdjust: "none",
  },
  animate: {
    transitionProperty: { default: "color, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.instant,
    transitionTimingFunction: ease.out,
  },
  on: {
    backgroundColor: { default: color.fillActive, [media.forcedColors]: "Highlight" },
    color: { default: color.contentPrimary, [media.forcedColors]: "HighlightText" },
  },
  first: { borderStartStartRadius: radius.md, borderEndStartRadius: radius.md },
  last: { borderStartEndRadius: radius.md, borderEndEndRadius: radius.md },
  pressed: { color: color.contentPrimary, textDecorationLine: "underline", textUnderlineOffset: space[1] },
  ring: { borderRadius: radius.md, outlineWidth: focus.width, outlineStyle: "solid", outlineColor: color.focusRing, outlineOffset: "-2px" },
})

export function Words(props: LevelRangeProps) {
  const { name, levels, value, onChange } = props
  const words = React.useRef<(HTMLSpanElement | null)[]>([])
  const sweep = React.useRef<{ before: Range; now: Range; anchor: number; start: Point; swept: boolean; touch: boolean } | null>(null)
  const [pressed, setPressed] = React.useState<number | null>(null)
  const { sliders, grab, hush, ring, animate } = useEnds(props)

  function locate({ clientX, clientY }: Point) {
    let best = { index: 0, down: Infinity, across: Infinity, at: 0 }
    words.current.slice(0, levels.length).forEach((word, index) => {
      const box = word!.getBoundingClientRect()
      const down = Math.max(box.top - clientY, clientY - box.bottom, 0)
      const across = Math.max(box.left - clientX, clientX - box.right, 0)
      if (down < best.down || (down === best.down && across < best.across)) {
        const lean = Math.min(Math.max((clientX - box.left) / box.width, 0), 1) - .5
        best = { index, down, across, at: index + lean * .9 }
      }
    })
    return best
  }

  const span = (anchor: number, index: number): Range => ({ min: Math.min(anchor, index), max: Math.max(anchor, index) })

  function commit(next: Range) {
    const current = sweep.current!
    if (same(next, current.now)) return
    current.now = next
    onChange(next)
  }

  const handlers = usePress({
    aim(point, touch) {
      if (touch) setPressed(point ? locate(point).index : null)
    },
    press(point, touch) {
      const { index } = locate(point)
      sweep.current = { before: value, now: value, anchor: index, start: point, swept: false, touch }
      setPressed(index)
      hush()
    },
    move(point) {
      const current = sweep.current
      if (!current) return
      const { index } = locate(point)
      if (!current.swept) {
        const travel = Math.hypot(point.clientX - current.start.clientX, point.clientY - current.start.clientY)
        if (index === current.anchor || travel < local.slop) return
        current.swept = true
      }
      setPressed(null)
      grab(index < current.anchor ? "min" : "max", current.touch)
      commit(span(current.anchor, index))
    },
    release() {
      const current = sweep.current
      if (current && !current.swept) {
        const { index, at } = locate(current.start)
        const onEnd = index === value.min || index === value.max
        const end = nearestEnd(value, at) ?? "max"
        grab(end, current.touch)
        commit(onEnd ? { min: index, max: index } : moveEnd(value, end, index, levels.length))
      }
      sweep.current = null
      setPressed(null)
    },
    cancel() {
      if (sweep.current) commit(sweep.current.before)
      sweep.current = null
      setPressed(null)
    },
  })

  return (
    <div role="group" aria-label={`${name} effort`} data-track="" {...handlers} {...stylex.props(styles.root)}>
      {levels.map((level, index) => (
        <span
          key={level}
          ref={node => { words.current[index] = node }}
          aria-hidden="true"
          data-word=""
          {...stylex.props(
            styles.word,
            animate && styles.animate,
            index >= value.min && index <= value.max && styles.on,
            index === value.min && styles.first,
            index === value.max && styles.last,
            index === pressed && styles.pressed,
            ring && index === value[ring] && styles.ring,
          )}
        >{level}</span>
      ))}
      {sliders}
    </div>
  )
}
