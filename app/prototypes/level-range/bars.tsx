"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { color, duration, ease, focus, media, radius, space, text } from "../../../registry/wlkr/tokens.stylex"
import { same, Tag, useSlide, type LevelRangeProps } from "./range"

const local = { step: "24px", touchStep: "36px", hit: "24px", touchHit: "44px", line: "20px", second: "72px", rest: "scaleY(.25)" }

const styles = stylex.create({
  root: { position: "relative" },
  words: { position: "relative", height: local.line, lineHeight: local.line, fontSize: text.md, color: color.contentPrimary, whiteSpace: "nowrap" },
  second: { position: "absolute", insetInlineStart: local.second },
  quiet: { color: color.contentSecondary },
  dash: { marginInlineEnd: space[1], color: color.contentSecondary },
  track: {
    position: "relative",
    display: "grid",
    height: { default: local.hit, [media.coarse]: local.touchHit },
    cursor: "pointer",
    touchAction: "pan-y",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  steps: (count: number) => ({
    gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
    width: { default: `calc(${count} * ${local.step})`, [media.coarse]: `min(100%, ${count} * ${local.touchStep})` },
  }),
  bar: {
    alignSelf: "center",
    height: space[2],
    marginInlineEnd: space["0_5"],
    borderRadius: radius.xs,
    backgroundColor: { default: color.contentTertiary, [media.forcedColors]: "GrayText" },
    forcedColorAdjust: "none",
    transform: local.rest,
  },
  animate: {
    transitionProperty: { default: "transform, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.instant,
    transitionTimingFunction: ease.out,
  },
  on: { backgroundColor: { default: color.contentPrimary, [media.forcedColors]: "Highlight" }, transform: "none" },
  pending: { transform: "none" },
  ring: { outlineWidth: focus.width, outlineStyle: "solid", outlineColor: color.focusRing, outlineOffset: focus.offset },
})

export function Bars(props: LevelRangeProps) {
  const { name, levels, value } = props
  const track = React.useRef<HTMLDivElement>(null)
  const { sliders, handlers, preview, touched, ring, animate, active } = useSlide(props, {
    slack: .5,
    position(point) {
      const box = track.current!.getBoundingClientRect()
      return (point.clientX - box.left) / box.width * levels.length - .5
    },
  })
  const pending = !same(preview, value)
  const within = (index: number, range: typeof value) => index >= range.min && index <= range.max

  return (
    <div role="group" aria-label={`${name} effort`} {...stylex.props(styles.root)}>
      <div aria-hidden="true" {...stylex.props(styles.words)}>
        <span {...stylex.props((pending ? preview.min === value.min : active === "max") && styles.quiet)}>{levels[preview.min]}</span>
        {preview.min !== preview.max && <span {...stylex.props(styles.second, (pending ? preview.max === value.max : active === "min") && styles.quiet)}><span {...stylex.props(styles.dash)}>–</span>{levels[preview.max]}</span>}
      </div>
      <div ref={track} data-track="" {...handlers} {...stylex.props(styles.track, styles.steps(levels.length))}>
        {levels.map((level, index) => {
          const on = within(index, value)
          const next = within(index, preview)
          return <span key={level} {...stylex.props(styles.bar, animate && styles.animate, on && next && styles.on, on !== next && styles.pending, ring && index === value[ring] && styles.ring)} />
        })}
        {sliders}
        {touched !== null && <Tag left={`${(touched + .5) / levels.length * 100}%`}>{levels[touched]}</Tag>}
      </div>
    </div>
  )
}
