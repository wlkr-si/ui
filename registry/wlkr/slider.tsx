"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, font, media, radius, shadow, space, weight } from "./tokens.stylex"

export type SliderSize = "xs" | "sm" | "default" | "lg"
export type SliderProps = Omit<React.ComponentProps<"input">, "type" | "size" | "value" | "defaultValue" | "min" | "max" | "step" | "children" | "dangerouslySetInnerHTML" | "style"> & {
  label?: string
  showValue?: boolean
  format?: (value: number) => string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  size?: SliderSize
  /** Where the slider sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Slider has. Everything else comes from the tokens. */
const local = {
  /** The thumb grows a little under the pointer, and more while held. */
  hoverScale: 1.1,
  pressScale: 1.2,
  thumbLine: "2px",
  leading: 1.2,
}

/** The track and thumb are drawn from three custom properties the wrapper sets: the thumb and track sizes for the
 *  size, and the fill for the value. The fill runs between the two thumb centres, so its end always sits under the
 *  middle of the thumb. */
const thumb = "var(--wlkr-slider-thumb)"
const trackLine = "var(--wlkr-slider-track)"

const track = {
  boxSizing: "border-box",
  inlineSize: "100%",
  blockSize: trackLine,
  borderWidth: 0,
  borderStyle: "none",
  borderColor: "currentColor",
  borderRadius: radius.full,
  backgroundColor: color.fillSecondary,
  backgroundImage: `linear-gradient(${color.actionPrimary}, ${color.actionPrimary}), linear-gradient(var(--wlkr-slider-toward), ${color.actionPrimary} var(--wlkr-slider-fill), transparent var(--wlkr-slider-fill))`,
  backgroundPosition: "var(--wlkr-slider-edge) center, center",
  backgroundSize: `calc(${thumb} / 2) 100%, calc(100% - ${thumb}) 100%`,
  backgroundRepeat: "no-repeat",
} as const

const knob = {
  boxSizing: "border-box",
  appearance: "none",
  inlineSize: thumb,
  blockSize: thumb,
  borderWidth: local.thumbLine,
  borderStyle: "solid",
  borderColor: color.actionPrimary,
  borderRadius: radius.full,
  backgroundColor: color.surfaceRaised,
  boxShadow: shadow.raised,
  transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
  transitionDuration: duration.fast,
  transitionTimingFunction: ease.out,
  outlineWidth: { default: null, ":focus-visible": focus.width },
  outlineStyle: { default: null, ":focus-visible": "solid" },
  outlineColor: { default: null, ":focus-visible": color.focusRing },
  outlineOffset: { default: null, ":focus-visible": focus.offset },
} as const

/** Grows the thumb on hover and press, held over hover; reduced motion keeps it still. */
const grow = {
  transform: {
    default: null,
    ":active": { default: `scale(${local.pressScale})`, [media.reducedMotion]: "none" },
    [media.hover]: {
      default: null,
      ":hover": { default: `scale(${local.hoverScale})`, [media.reducedMotion]: "none" },
      ":active": { default: `scale(${local.pressScale})`, [media.reducedMotion]: "none" },
    },
  },
} as const

const styles = stylex.create({
  root: {
    "--wlkr-slider-toward": { default: "to right", ":dir(rtl)": "to left" },
    "--wlkr-slider-edge": { default: "left", ":dir(rtl)": "right" },
    boxSizing: "border-box",
    display: "grid",
    alignContent: "center",
    inlineSize: "100%",
    minInlineSize: 0,
    fontFamily: "inherit",
  },
  fill: (percent: string) => ({ "--wlkr-slider-fill": percent }),
  disabled: { opacity: faded.opacity },
  xs: { "--wlkr-slider-thumb": space[3], "--wlkr-slider-track": space[1], gap: control.gapXs, minBlockSize: control.hXs },
  sm: { "--wlkr-slider-thumb": `calc(${space[3]} + 2px)`, "--wlkr-slider-track": space[1], gap: control.gapSm, minBlockSize: control.hSm },
  md: { "--wlkr-slider-thumb": space[4], "--wlkr-slider-track": space[1], gap: control.gapMd, minBlockSize: control.hMd },
  lg: { "--wlkr-slider-thumb": space[5], "--wlkr-slider-track": space["1_5"], gap: control.gapLg, minBlockSize: control.hLg },

  readout: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: `${space["0_5"]} ${space[2]}`,
    lineHeight: local.leading,
    overflowWrap: "anywhere",
  },
  textXs: { fontSize: control.textXs },
  textSm: { fontSize: control.textSm },
  textMd: { fontSize: control.textMd },
  textLg: { fontSize: control.textLg },
  label: { color: color.contentPrimary, fontWeight: weight.medium },
  value: {
    marginInlineStart: "auto",
    color: color.contentSecondary,
    fontFamily: `${font.mono}`,
    fontVariantNumeric: "tabular-nums",
  },

  /** The native range input keeps the keyboard, touch and form behaviour; only its track and thumb are redrawn. */
  input: {
    boxSizing: "border-box",
    appearance: "none",
    WebkitAppearance: "none",
    display: "block",
    inlineSize: "100%",
    blockSize: `calc(${thumb} + ${space[1]})`,
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    backgroundColor: "transparent",
    backgroundImage: "none",
    fontFamily: "inherit",
    cursor: "pointer",
    touchAction: "pan-y",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": "medium" },
    outlineStyle: { default: null, ":focus-visible": "none" },
    outlineColor: { default: null, ":focus-visible": "currentColor" },
    "::-webkit-slider-runnable-track": { ...track },
    "::-moz-range-track": { ...track },
    "::-webkit-slider-thumb": { ...knob, marginBlockStart: `calc((${trackLine} - ${thumb}) / 2)` },
    "::-moz-range-thumb": { ...knob },
  },
  inputDisabled: { cursor: "not-allowed" },
  inputLive: {
    "::-webkit-slider-thumb": { ...grow },
    "::-moz-range-thumb": { ...grow },
  },
})

const sizeStyle = {
  xs: { root: styles.xs, text: styles.textXs },
  sm: { root: styles.sm, text: styles.textSm },
  default: { root: styles.md, text: styles.textMd },
  lg: { root: styles.lg, text: styles.textLg },
} as const

export function Slider({ label, showValue, format, value, defaultValue, onValueChange, onChange, min = 0, max = 100, step = 1, size = "default", disabled, id, className, xstyle, ...props }: SliderProps) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const [internal, setInternal] = React.useState(defaultValue ?? min)
  const span = max - min
  const raw = value ?? internal
  const current = span > 0 && Number.isFinite(raw) ? Math.min(Math.max(raw, min), max) : min
  const fill = span > 0 ? (current - min) / span * 100 : 0
  const text = format ? format(current) : String(current)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.currentTarget.valueAsNumber
    onChange?.(event)
    if (Number.isNaN(next)) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const sized = sizeStyle[size]
  const sx = stylex.props(styles.root, sized.root, disabled && styles.disabled, styles.fill(fill + "%"), xstyle)
  return (
    <div
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-size={size}
      data-disabled={disabled || undefined}
    >
      {(label || showValue) && <div {...stylex.props(styles.readout, sized.text)}>
        {label && <label {...stylex.props(styles.label)} htmlFor={inputId}>{label}</label>}
        {showValue && <output {...stylex.props(styles.value)} htmlFor={inputId}>{text}</output>}
      </div>}
      <input
        {...props}
        id={inputId}
        {...stylex.props(styles.input, disabled ? styles.inputDisabled : styles.inputLive)}
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-valuetext={format ? text : undefined}
        onChange={handleChange}
      />
    </div>
  )
}
