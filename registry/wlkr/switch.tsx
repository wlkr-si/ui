"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Switch as SwitchPrimitive } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, space, weight } from "./tokens.stylex"

export type SwitchSize = "xs" | "sm" | "default" | "lg"

export type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, "asChild" | "dangerouslySetInnerHTML" | "style"> & {
  size?: SwitchSize
  /** Where the switch sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only Switch has. Everything else comes from the tokens. */
const local = {
  leading: 1.25,
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: "transparent",
    color: color.contentPrimary,
    cursor: { default: "pointer", ":disabled": "default" },
    textAlign: "start",
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: local.leading,
    opacity: { default: null, ":disabled": faded.opacity },
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, ":disabled": "none", [media.reducedMotion]: "none" } },
  },
  /** The track takes its colours from the control, so hovering anywhere on the label changes it. */
  off: {
    "--wlkr-switch-fill": color.fillSecondary,
    "--wlkr-switch-edge": { default: color.borderDefault, [media.hover]: { default: color.borderDefault, ":hover": { default: color.borderStrong, ":disabled": color.borderDefault } } },
  },
  on: {
    "--wlkr-switch-fill": { default: color.actionPrimary, [media.hover]: { default: color.actionPrimary, ":hover": { default: color.actionPrimaryHover, ":disabled": color.actionPrimary } } },
    "--wlkr-switch-edge": color.actionPrimary,
  },
  invalid: { "--wlkr-switch-edge": color.danger },
  /** Disabled controls leave the press to the page, as the CSS version did. */
  still: { transform: null },

  xs: { minHeight: control.hXs, gap: control.gapXs, fontSize: control.textXs },
  sm: { minHeight: control.hSm, gap: control.gapSm, fontSize: control.textSm },
  md: { minHeight: control.hMd, gap: control.gapMd, fontSize: control.textMd },
  lg: { minHeight: control.hLg, gap: control.gapLg, fontSize: control.textLg },

  track: {
    boxSizing: "border-box",
    position: "relative",
    display: "inline-block",
    flex: "none",
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: "var(--wlkr-switch-edge)",
    borderRadius: radius.full,
    backgroundColor: "var(--wlkr-switch-fill)",
    color: color.contentSecondary,
    transitionProperty: { default: "border-color, background-color, color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  trackOn: { color: color.actionPrimaryInk },
  /** The track is twice as wide as it is tall. */
  trackXs: { width: `calc(${control.iconXs} * 2)`, height: control.iconXs },
  trackSm: { width: `calc(${control.iconSm} * 2)`, height: control.iconSm },
  trackMd: { width: `calc(${control.iconMd} * 2)`, height: control.iconMd },
  trackLg: { width: `calc(${control.iconLg} * 2)`, height: control.iconLg },

  thumb: {
    position: "absolute",
    insetBlock: space["0_5"],
    insetInlineStart: space["0_5"],
    aspectRatio: 1,
    borderRadius: radius.full,
    backgroundColor: "currentColor",
    transitionProperty: { default: "inset-inline-start", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  /** On, the thumb moves one track height along. */
  thumbOnXs: { insetInlineStart: `calc(${control.iconXs} + ${space["0_5"]})` },
  thumbOnSm: { insetInlineStart: `calc(${control.iconSm} + ${space["0_5"]})` },
  thumbOnMd: { insetInlineStart: `calc(${control.iconMd} + ${space["0_5"]})` },
  thumbOnLg: { insetInlineStart: `calc(${control.iconLg} + ${space["0_5"]})` },

  label: { minWidth: 0, overflowWrap: "anywhere" },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const
const trackStyle = { xs: styles.trackXs, sm: styles.trackSm, default: styles.trackMd, lg: styles.trackLg } as const
const thumbOnStyle = { xs: styles.thumbOnXs, sm: styles.thumbOnSm, default: styles.thumbOnMd, lg: styles.thumbOnLg } as const

const isInvalid = (value: React.AriaAttributes["aria-invalid"]) => value === true || value === "true" || value === "grammar" || value === "spelling"

/** Turns a setting on or off, on the control scale. */
export function Switch({ size = "default", checked, defaultChecked = false, onCheckedChange, className, xstyle, children, ...props }: SwitchProps) {
  // The track and thumb follow the state, so it is tracked here and handed to Radix.
  const [inner, setInner] = React.useState(defaultChecked)
  const on = checked ?? inner
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    on ? styles.on : styles.off,
    isInvalid(props["aria-invalid"]) && styles.invalid,
    props.disabled && styles.still,
    xstyle,
  )
  return (
    <SwitchPrimitive.Root {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-size={size} checked={on} defaultChecked={defaultChecked} onCheckedChange={next => {
      if (checked === undefined) setInner(next)
      onCheckedChange?.(next)
    }}>
      <span {...stylex.props(styles.track, trackStyle[size], on && styles.trackOn)} aria-hidden="true">
        <SwitchPrimitive.Thumb {...stylex.props(styles.thumb, on && thumbOnStyle[size])} />
      </span>
      {children != null && <span {...stylex.props(styles.label)}>{children}</span>}
    </SwitchPrimitive.Root>
  )
}
