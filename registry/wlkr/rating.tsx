"use client"

import { useState } from "react"
import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Star } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, font, media, press, radius, space } from "./tokens.stylex"

export type RatingSize = "xs" | "sm" | "default" | "lg"
export type RatingProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "defaultValue" | "onChange" | "style"> & {
  label: string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  step?: 1 | 0.5
  size?: RatingSize
  readOnly?: boolean
  disabled?: boolean
  clearable?: boolean
  showValue?: boolean
  name?: string
  /** Where the rating sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Rating has. Everything else comes from the tokens. */
const local = {
  stroke: 1.5,
  /** A new score pops in from a little smaller. */
  popFrom: 0.7,
  /** Star sizes, one per control size. */
  starXs: `calc(${space[3]} + ${space["0_5"]})`,
  starSm: space[4],
  starMd: space[5],
  starLg: space[6],
}

const pop = stylex.keyframes({
  from: { transform: `scale(${local.popFrom})` },
  to: { transform: "scale(1)" },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    fontFamily: "inherit",
    verticalAlign: "middle",
  },
  rootXs: { gap: control.gapXs, minBlockSize: control.hXs },
  rootSm: { gap: control.gapSm, minBlockSize: control.hSm },
  rootMd: { gap: control.gapMd, minBlockSize: control.hMd },
  rootLg: { gap: control.gapLg, minBlockSize: control.hLg },
  disabled: { opacity: faded.opacity },
  stars: { display: "inline-flex", alignItems: "center", gap: space["0_5"] },
  star: {
    position: "relative",
    display: "block",
    flex: "none",
    borderRadius: radius.xs,
    outlineWidth: { default: null, [stylex.when.descendant(":focus-visible")]: focus.width },
    outlineStyle: { default: null, [stylex.when.descendant(":focus-visible")]: "solid" },
    outlineColor: { default: null, [stylex.when.descendant(":focus-visible")]: color.focusRing },
    outlineOffset: { default: null, [stylex.when.descendant(":focus-visible")]: focus.offset },
  },
  starXs: { inlineSize: local.starXs, blockSize: local.starXs },
  starSm: { inlineSize: local.starSm, blockSize: local.starSm },
  starMd: { inlineSize: local.starMd, blockSize: local.starMd },
  starLg: { inlineSize: local.starLg, blockSize: local.starLg },
  /** Pressing a star's hit area shrinks the glyph before it. */
  glyph: {
    position: "relative",
    display: "block",
    inlineSize: "100%",
    blockSize: "100%",
    transform: { default: null, [stylex.when.siblingAfter(":active")]: `scale(${press.scale})`, [media.reducedMotion]: "none" },
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  pop: {
    animationName: { default: pop, [media.reducedMotion]: "none" },
    animationDuration: duration.slow,
    animationTimingFunction: ease.spring,
  },
  icon: {
    position: "absolute",
    inset: 0,
    inlineSize: "100%",
    blockSize: "100%",
    strokeWidth: local.stroke,
  },
  base: { color: color.borderStrong, fill: color.fillSubtle },
  /** The filled star sits over the empty one and is clipped to its share of the value, so halves and averages need no extra artwork. */
  fill: {
    color: color.warning,
    fill: "currentColor",
    clipPath: { default: "inset(0 var(--wlkr-rating-rest) 0 0)", ":dir(rtl)": "inset(0 0 0 var(--wlkr-rating-rest))" },
    transitionProperty: { default: "clip-path", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  rest: (rest: string) => ({ "--wlkr-rating-rest": rest }),
  hit: {
    position: "absolute",
    insetInlineStart: 0,
    inlineSize: "100%",
    margin: 0,
    padding: 0,
    appearance: "none",
    backgroundColor: "transparent",
    backgroundImage: "none",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: "inherit",
    /** The star draws the focus ring, so the button itself never does. */
    outlineStyle: "none",
    outlineWidth: "medium",
    outlineColor: "currentColor",
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    fontStyle: "inherit",
    lineHeight: "inherit",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
  },
  /** The hit area is as tall as the control, centred on the star. */
  hitXs: { insetBlock: `calc((${local.starXs} - ${control.hXs}) / 2)` },
  hitSm: { insetBlock: `calc((${local.starSm} - ${control.hSm}) / 2)` },
  hitMd: { insetBlock: `calc((${local.starMd} - ${control.hMd}) / 2)` },
  hitLg: { insetBlock: `calc((${local.starLg} - ${control.hLg}) / 2)` },
  halfStart: { inlineSize: "50%" },
  halfEnd: { inlineSize: "50%", insetInlineStart: "50%" },
  hitDisabled: { cursor: "default" },
  value: {
    color: color.contentSecondary,
    fontFamily: font.mono,
    fontVariantNumeric: "tabular-nums",
    lineHeight: 1,
  },
  valueXs: { fontSize: control.textXs },
  valueSm: { fontSize: control.textSm },
  valueMd: { fontSize: control.textMd },
  valueLg: { fontSize: control.textLg },
})

const sized = {
  xs: { root: styles.rootXs, star: styles.starXs, hit: styles.hitXs, value: styles.valueXs },
  sm: { root: styles.rootSm, star: styles.starSm, hit: styles.hitSm, value: styles.valueSm },
  default: { root: styles.rootMd, star: styles.starMd, hit: styles.hitMd, value: styles.valueMd },
  lg: { root: styles.rootLg, star: styles.starLg, hit: styles.hitLg, value: styles.valueLg },
} as const


/** A star rating: radio semantics, whole or half steps, a hover preview and a fractional read-only display. */
export function Rating({
  label,
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  step = 1,
  size = "default",
  readOnly,
  disabled,
  clearable,
  showValue,
  name,
  className,
  xstyle,
  onKeyDown,
  onPointerLeave,
  ...props
}: RatingProps) {
  const [inner, setInner] = useState(defaultValue)
  const [hover, setHover] = useState<number | null>(null)
  const [pop, setPop] = useState<{ star: number; count: number } | null>(null)

  const limit = Number.isFinite(max) && max >= 1 ? Math.floor(max) : 5
  const raw = value ?? inner
  const current = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), limit) : 0
  const shown = !readOnly && hover !== null ? hover : current
  const values = Array.from({ length: limit / step }, (_, index) => (index + 1) * step)
  const checkedIndex = values.indexOf(current)
  const readout = readOnly || step === 0.5 ? shown.toFixed(1) : String(shown)
  const scale = sized[size] ?? sized.default
  const sx = stylex.props(styles.root, scale.root, disabled && styles.disabled, xstyle)

  function commit(next: number) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
    if (next > 0) setPop((previous) => ({ star: Math.ceil(next), count: (previous?.count ?? 0) + 1 }))
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || readOnly || disabled) return
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const last = values.length - 1
    const forward = event.key === "ArrowDown" || event.key === (rtl ? "ArrowLeft" : "ArrowRight")
    const backward = event.key === "ArrowUp" || event.key === (rtl ? "ArrowRight" : "ArrowLeft")
    let index: number
    if (forward) index = checkedIndex === -1 || checkedIndex === last ? 0 : checkedIndex + 1
    else if (backward) index = checkedIndex <= 0 ? last : checkedIndex - 1
    else if (event.key === "Home") index = 0
    else if (event.key === "End") index = last
    else return
    const next = values[index]
    if (next === undefined) return
    event.preventDefault()
    commit(next)
    event.currentTarget.querySelector<HTMLElement>(`[data-value="${next}"]`)?.focus()
  }

  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-size={size}
      data-disabled={disabled || undefined}
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `${label}: ${readout} out of ${limit}` : label}
      aria-disabled={!readOnly && disabled ? true : undefined}
      onKeyDown={handleKeyDown}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        setHover(null)
      }}
    >
      <span {...stylex.props(styles.stars)}>
        {Array.from({ length: limit }, (_, index) => {
          const star = index + 1
          const fill = Math.min(Math.max(shown - index, 0), 1)
          const popping = pop?.star === star
          const options = step === 0.5 ? [star - 0.5, star] : [star]
          return (
            <span key={star} {...stylex.props(styles.star, scale.star)}>
              <span key={popping ? pop?.count : 0} {...stylex.props(styles.glyph, popping && styles.pop)} aria-hidden="true">
                <Star {...stylex.props(styles.icon, styles.base)} />
                <Star {...stylex.props(styles.icon, styles.fill, styles.rest(`${100 - fill * 100}%`))} />
              </span>
              {!readOnly && options.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  {...stylex.props(stylex.defaultMarker(), styles.hit, scale.hit, step === 0.5 && (option === star ? styles.halfEnd : styles.halfStart), disabled && styles.hitDisabled)}
                  data-value={option}
                  aria-checked={option === current}
                  aria-label={`${option} ${option === 1 ? "star" : "stars"}`}
                  tabIndex={option === current || (checkedIndex === -1 && option === values[0]) ? 0 : -1}
                  disabled={disabled}
                  onClick={() => commit(clearable && option === current ? 0 : option)}
                  onPointerEnter={(event) => {
                    if (!disabled && event.pointerType === "mouse") setHover(option)
                  }}
                />
              ))}
            </span>
          )
        })}
      </span>
      {showValue && <span {...stylex.props(styles.value, scale.value)} aria-hidden="true">{readout}</span>}
      {name && !readOnly && <input type="hidden" name={name} value={current} disabled={disabled} />}
    </div>
  )
}
