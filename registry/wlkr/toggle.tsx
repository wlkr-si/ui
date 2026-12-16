"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, weight } from "./tokens.stylex"

export type ToggleSize = "xs" | "sm" | "default" | "lg"
export type ToggleVariant = "ghost" | "outline"
export type ToggleProps = Omit<React.ComponentProps<"button">, "type" | "aria-pressed" | "onChange" | "style"> & {
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  size?: ToggleSize
  variant?: ToggleVariant
  /** Where the toggle sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: radius.md,
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": { default: color.fillHover, ":disabled": "transparent" } } },
    color: { default: color.contentSecondary, [media.hover]: { default: color.contentSecondary, ":hover": { default: color.contentPrimary, ":disabled": color.contentSecondary } } },
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    cursor: { default: "pointer", ":disabled": "not-allowed" },
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    opacity: { default: null, ":disabled": faded.opacity },
    transitionProperty: { default: "background-color, color, border-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, ":disabled": "none", [media.reducedMotion]: "none" } },
  },
  outline: { borderColor: color.borderDefault },
  pressed: { backgroundColor: color.fillActive, color: color.contentPrimary },
  outlinePressed: { borderColor: color.borderStrong },
  /** Disabled toggles leave the press to the page, as the CSS version did. */
  still: { transform: null },

  xs: { "--wlkr-icon-size": control.iconXs, blockSize: control.hXs, minInlineSize: control.hXs, paddingInline: control.pxXs, gap: control.gapXs, fontSize: control.textXs },
  sm: { "--wlkr-icon-size": control.iconSm, blockSize: control.hSm, minInlineSize: control.hSm, paddingInline: control.pxSm, gap: control.gapSm, fontSize: control.textSm },
  md: { "--wlkr-icon-size": control.iconMd, blockSize: control.hMd, minInlineSize: control.hMd, paddingInline: control.pxMd, gap: control.gapMd, fontSize: control.textMd },
  lg: { "--wlkr-icon-size": control.iconLg, blockSize: control.hLg, minInlineSize: control.hLg, paddingInline: control.pxLg, gap: control.gapLg, fontSize: control.textLg },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const

/** A button that stays pressed, for one setting that is on or off. */
export function Toggle({ pressed, defaultPressed = false, onPressedChange, size = "default", variant = "ghost", className, xstyle, onClick, ...props }: ToggleProps) {
  const [inner, setInner] = React.useState(defaultPressed)
  const on = pressed ?? inner
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    variant === "outline" && styles.outline,
    on && styles.pressed,
    on && variant === "outline" && styles.outlinePressed,
    props.disabled && styles.still,
    xstyle,
  )

  return (
    <button
      {...props}
      {...sx}
      type="button"
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-wlkr-icons="inert"
      data-size={size}
      data-variant={variant}
      aria-pressed={on}
      onClick={event => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (pressed === undefined) setInner(!on)
        onPressedChange?.(!on)
      }}
    />
  )
}
