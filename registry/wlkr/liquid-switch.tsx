"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, radius, space } from "./tokens.stylex"

export type LiquidSwitchProps = Omit<React.ComponentPropsWithoutRef<"button">, "type" | "role" | "value" | "children" | "defaultChecked" | "aria-checked" | "style"> & {
  /** Controlled state. Pair with `onCheckedChange`. */
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  /** Uncontrolled starting state. */
  defaultChecked?: boolean
  /** Accessible name when there is no visible label. Otherwise wrap the switch in a `<label>` or pass `aria-labelledby`. */
  label?: string
  /** Colour of the on state. */
  tone?: "ink" | "brand"
  size?: "sm" | "md"
  /** With `name`, a hidden checkbox carries the state in native form submissions. */
  name?: string
  /** Submitted value while on. */
  value?: string
  /** Where the switch sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only LiquidSwitch has. Everything else comes from the tokens. */
const local = {
  /** The hit area is at least 44px each way, larger than the track. */
  hit: "44px",
  width: "44px",
  height: "24px",
  widthSm: "36px",
  heightSm: "20px",
  /** The thumb is the track's height less the 2px inset on each side, and travels the width less the height. */
  thumb: "20px",
  thumbSm: "16px",
  travel: "20px",
  travelSm: "16px",
  corner: "1px",
  neck: "42%",
  ringGap: "4px",
  /** Colour lands once the drop has crossed. */
  land: "180ms",
  landDelay: "140ms",
  squish: "140ms",
  /** The settling curve, also written out in the track's transition. */
  soft: "cubic-bezier(.2,.7,.2,1)",
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    flex: "none",
    width: local.width,
    height: local.height,
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.sm,
    backgroundColor: "transparent",
    cursor: "pointer",
    verticalAlign: "middle",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
    "::before": {
      content: '""',
      position: "absolute",
      left: "50%",
      top: "50%",
      width: `max(100%, ${local.hit})`,
      height: local.hit,
      transform: "translate(-50%, -50%)",
    },
  },
  rootSm: { width: local.widthSm, height: local.heightSm },
  blocked: { opacity: faded.opacity, cursor: "default" },

  track: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    borderRadius: radius.sm,
    backgroundColor: color.fillSecondary,
    boxShadow: `inset 0 0 0 ${control.border} ${color.borderDefault}`,
    pointerEvents: "none",
    transitionProperty: { default: "background-color, box-shadow", [media.reducedMotion]: "none" },
    transitionDuration: local.land,
    transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
    transitionDelay: local.landDelay,
  },
  trackBrand: { backgroundColor: color.brand, boxShadow: `inset 0 0 0 ${control.border} ${color.brand}` },
  trackInk: { backgroundColor: color.contentPrimary, boxShadow: `inset 0 0 0 ${control.border} ${color.contentPrimary}` },
  filterDefs: { position: "absolute", width: 0, height: 0 },
  goo: { position: "absolute", inset: space["0_5"] },
  gooFilter: (filter: string) => ({ filter }),

  /** The thumb is three shapes: a head and a tail that travel, and a neck between them. */
  shape: { position: "absolute", left: 0, backgroundColor: color.contentSecondary },
  knobBrand: { backgroundColor: color.brandInk },
  knobInk: { backgroundColor: color.surfacePage },
  end: { top: 0, bottom: 0, width: local.thumb, borderRadius: local.corner },
  endSm: { width: local.thumbSm },
  neck: {
    top: "50%",
    height: local.neck,
    transform: "translateY(-50%)",
    right: `calc(100% - ${local.thumb})`,
    transitionProperty: { default: "background-color, left, right", [media.reducedMotion]: "none" },
    transitionDuration: `${local.land}, ${duration.slow}, ${duration.slower}`,
    transitionTimingFunction: `${local.soft}, ${ease.spring}, ${ease.inOut}`,
    transitionDelay: `${local.landDelay}, 0s, 0s`,
  },
  neckSm: { right: `calc(100% - ${local.thumbSm})` },
  neckOn: {
    left: local.travel,
    right: 0,
    transitionProperty: { default: "background-color, right, left", [media.reducedMotion]: "none" },
  },
  neckOnSm: { left: local.travelSm },
  head: {
    transitionProperty: { default: "background-color, transform, width", [media.reducedMotion]: "none" },
    transitionDuration: `${local.land}, ${duration.slow}, ${local.squish}`,
    transitionTimingFunction: `${local.soft}, ${ease.spring}, ${local.soft}`,
    transitionDelay: `${local.landDelay}, 0s, 0s`,
  },
  tail: {
    transitionProperty: { default: "background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: `${local.land}, ${duration.slower}`,
    transitionTimingFunction: `${local.soft}, ${ease.inOut}`,
    transitionDelay: `${local.landDelay}, 0s`,
  },
  on: { transform: `translateX(${local.travel})` },
  onSm: { transform: `translateX(${local.travelSm})` },
  /** Pressing and holding widens the head toward the far side. Reduced motion outranks the press and keeps it still. */
  press: { width: { default: local.thumb, [stylex.when.ancestor(":active")]: `calc(${local.thumb} * 1.25)`, [media.reducedMotion]: local.thumb } },
  pressSm: { width: { default: local.thumbSm, [stylex.when.ancestor(":active")]: `calc(${local.thumbSm} * 1.25)`, [media.reducedMotion]: local.thumbSm } },
  pressOn: {
    transform: {
      default: `translateX(${local.travel})`,
      [stylex.when.ancestor(":active")]: `translateX(calc(${local.travel} - ${local.thumb} * .25))`,
      [media.reducedMotion]: `translateX(${local.travel})`,
    },
  },
  pressOnSm: {
    transform: {
      default: `translateX(${local.travelSm})`,
      [stylex.when.ancestor(":active")]: `translateX(calc(${local.travelSm} - ${local.thumbSm} * .25))`,
      [media.reducedMotion]: `translateX(${local.travelSm})`,
    },
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** A switch whose thumb is a drop: it stretches across the track, necks, and snaps to the other side. */
export function LiquidSwitch({ checked, onCheckedChange, defaultChecked = false, label, tone = "brand", size = "md", name, value = "on", disabled = false, className, xstyle, onClick, ...props }: LiquidSwitchProps) {
  const [internal, setInternal] = React.useState(Boolean(defaultChecked))
  const on = checked !== undefined ? Boolean(checked) : internal
  const filter = `wlkr-liquid-switch-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const blur = size === "sm" ? 1.5 : 2

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
    if (event.defaultPrevented || disabled) return
    if (checked === undefined) setInternal(!on)
    onCheckedChange?.(!on)
  }

  const ink = tone === "ink"
  const small = size === "sm"
  const shape = [styles.shape, on && (ink ? styles.knobInk : styles.knobBrand)]
  const end = [shape, styles.end, small && styles.endSm]
  const across = on && (small ? styles.onSm : styles.on)
  const press = !disabled && [small ? styles.pressSm : styles.press, on && (small ? styles.pressOnSm : styles.pressOn)]

  return (
    <>
      <button
        aria-label={label}
        {...props}
        type="button"
        role="switch"
        aria-checked={on}
        disabled={disabled}
        {...withClass(stylex.props(stylex.defaultMarker(), styles.root, small && styles.rootSm, disabled && styles.blocked, xstyle), className)}
        data-tone={ink ? "ink" : "brand"}
        data-size={small ? "sm" : "md"}
        onClick={handleClick}
      >
        <span {...stylex.props(styles.track, on && (ink ? styles.trackInk : styles.trackBrand))} aria-hidden="true">
          <svg {...stylex.props(styles.filterDefs)} focusable="false">
            <filter id={filter} colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation={blur} />
              <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 16 -7" />
            </filter>
          </svg>
          <span {...stylex.props(styles.goo, styles.gooFilter(`url(#${filter})`))}>
            <span {...stylex.props(end, styles.tail, across)} />
            <span {...stylex.props(shape, styles.neck, small && styles.neckSm, on && styles.neckOn, on && small && styles.neckOnSm)} />
            <span {...stylex.props(end, styles.head, across, press)} />
          </span>
        </span>
      </button>
      {name && <input type="checkbox" hidden aria-hidden="true" tabIndex={-1} name={name} value={value} checked={on} disabled={disabled} readOnly />}
    </>
  )
}
