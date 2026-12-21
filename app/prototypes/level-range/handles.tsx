"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { color, control, duration, ease, focus, media, radius, space, text } from "../../../registry/wlkr/tokens.stylex"
import { ENDS, same, Tag, useSlide, type LevelRangeProps, type Range } from "./range"

const local = { knob: "14px", touchKnob: "20px", hit: "24px", touchHit: "44px", line: "20px", edge: "2px", stop: "4px", held: "scale(1.15)" }
const knob = "var(--wlkr-level-range-knob)"

const styles = stylex.create({
  root: { "--wlkr-level-range-knob": { default: local.knob, [media.coarse]: local.touchKnob }, position: "relative" },
  words: { display: "flex", justifyContent: "space-between", height: local.line, lineHeight: local.line, fontSize: text.md, color: color.contentPrimary, whiteSpace: "nowrap" },
  quiet: { color: color.contentSecondary },
  track: {
    position: "relative",
    height: { default: local.hit, [media.coarse]: local.touchHit },
    cursor: "pointer",
    touchAction: "pan-y",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  line: {
    position: "absolute",
    top: "50%",
    insetInline: 0,
    height: space["0_5"],
    marginTop: "-1px",
    borderRadius: radius.full,
    backgroundColor: { default: color.borderStrong, [media.forcedColors]: "GrayText" },
    forcedColorAdjust: "none",
  },
  rail: { position: "absolute", insetBlock: 0, insetInline: `calc(${knob} / 2)`, pointerEvents: "none" },
  fill: {
    position: "absolute",
    top: "50%",
    insetInline: 0,
    height: space["0_5"],
    marginTop: "-1px",
    backgroundColor: { default: color.actionPrimary, [media.forcedColors]: "Highlight" },
    forcedColorAdjust: "none",
    transformOrigin: "left",
  },
  stop: {
    position: "absolute",
    top: "50%",
    width: local.stop,
    height: local.stop,
    borderRadius: radius.full,
    backgroundColor: { default: color.contentTertiary, [media.forcedColors]: "GrayText" },
    forcedColorAdjust: "none",
    transform: "translate(-50%, -50%)",
  },
  passed: { backgroundColor: { default: color.actionPrimary, [media.forcedColors]: "Highlight" } },
  left: (left: string) => ({ left }),
  carrier: { position: "absolute", inset: 0 },
  shift: (transform: string) => ({ transform }),
  glide: {
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  handle: {
    boxSizing: "border-box",
    position: "absolute",
    top: `calc(50% - ${knob} / 2)`,
    right: `calc(${knob} / -2)`,
    width: knob,
    height: knob,
    borderWidth: local.edge,
    borderStyle: "solid",
    borderColor: color.actionPrimary,
    borderRadius: radius.full,
    backgroundColor: color.surfacePage,
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  held: { transform: { default: local.held, [media.reducedMotion]: "none" } },
  ghost: { borderWidth: control.border, borderColor: color.contentTertiary },
  ring: { outlineWidth: focus.width, outlineStyle: "solid", outlineColor: color.focusRing, outlineOffset: focus.offset },
})

export function Handles(props: LevelRangeProps) {
  const { name, levels, value } = props
  const last = levels.length - 1
  const rail = React.useRef<HTMLDivElement>(null)
  const fill = React.useRef<HTMLSpanElement>(null)
  const min = React.useRef<HTMLSpanElement>(null)
  const max = React.useRef<HTMLSpanElement>(null)

  const slide = (at: number) => `translateX(${(at / last - 1) * 100}%)`
  const stretch = (range: Range) => `translateX(${range.min / last * 100}%) scaleX(${(range.max - range.min) / last})`
  const pin = (node: HTMLElement | null, transform: string) => {
    if (!node) return
    node.style.transform = transform
    node.style.transition = transform ? "none" : ""
  }

  const { sliders, handlers, preview, touched, ring, animate, held, active, aimed } = useSlide(props, {
    slack: .1,
    keepGrip: true,
    position(point) {
      const box = rail.current!.getBoundingClientRect()
      return (point.clientX - box.left) / box.width * last
    },
    follow(range) {
      pin(min.current, slide(range.min))
      pin(max.current, slide(range.max))
      pin(fill.current, stretch(range))
    },
    settle() {
      for (const part of [min, max, fill]) pin(part.current, "")
    },
  })
  const pending = !same(preview, value)
  const ghost = pending && aimed ? aimed.index : null

  return (
    <div role="group" aria-label={`${name} effort`} {...stylex.props(styles.root)}>
      <div aria-hidden="true" {...stylex.props(styles.words)}>
        <span {...stylex.props((pending ? preview.min === value.min : active === "max") && styles.quiet)}>{levels[preview.min]}</span>
        {preview.min !== preview.max && <span {...stylex.props((pending ? preview.max === value.max : active === "min") && styles.quiet)}>{levels[preview.max]}</span>}
      </div>
      <div data-track="" {...handlers} {...stylex.props(styles.track)}>
        <span {...stylex.props(styles.line)} />
        <div ref={rail} {...stylex.props(styles.rail)}>
          <span ref={fill} {...stylex.props(styles.fill, styles.shift(stretch(value)), animate && styles.glide)} />
          {levels.map((level, index) => <span key={level} {...stylex.props(styles.stop, index > value.min && index < value.max && styles.passed, styles.left(`${index / last * 100}%`))} />)}
          {ghost !== null && <span {...stylex.props(styles.carrier, styles.shift(slide(ghost)))}><span {...stylex.props(styles.handle, styles.ghost)} /></span>}
          {ENDS.map(end => (
            <span key={end} ref={end === "min" ? min : max} data-handle={end} {...stylex.props(styles.carrier, styles.shift(slide(value[end])), animate && styles.glide)}>
              <span {...stylex.props(styles.handle, held && (held.end ?? end) === end && styles.held, ring === end && styles.ring)} />
            </span>
          ))}
          {touched !== null && <Tag left={`${touched / last * 100}%`}>{levels[touched]}</Tag>}
        </div>
        {sliders}
      </div>
    </div>
  )
}
