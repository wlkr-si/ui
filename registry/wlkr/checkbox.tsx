"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Check, Minus } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, weight } from "./tokens.stylex"

export type CheckboxSize = "xs" | "sm" | "default" | "lg"
type CheckedState = boolean | "indeterminate"

export type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive.Root>, "asChild" | "dangerouslySetInnerHTML" | "style"> & {
  size?: CheckboxSize
  /** Where the checkbox sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only Checkbox has. Everything else comes from the tokens. */
const local = {
  leading: 1.25,
}

const styles = stylex.create({
  root: {
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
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
  /** The box takes its colours from the control, so hovering anywhere on the label changes it. */
  unchecked: {
    "--wlkr-checkbox-fill": { default: "transparent", [media.hover]: { default: "transparent", ":hover": { default: color.fillHover, ":disabled": "transparent" } } },
    "--wlkr-checkbox-edge": { default: color.borderDefault, [media.hover]: { default: color.borderDefault, ":hover": { default: color.borderStrong, ":disabled": color.borderDefault } } },
  },
  checked: {
    "--wlkr-checkbox-fill": { default: color.actionPrimary, [media.hover]: { default: color.actionPrimary, ":hover": { default: color.actionPrimaryHover, ":disabled": color.actionPrimary } } },
    "--wlkr-checkbox-edge": color.actionPrimary,
  },
  invalid: { "--wlkr-checkbox-edge": color.danger },
  /** Disabled controls leave the press to the page, as the CSS version did. */
  still: { transform: null },

  xs: { minHeight: control.hXs, minWidth: control.hXs, gap: control.gapXs, fontSize: control.textXs },
  sm: { minHeight: control.hSm, minWidth: control.hSm, gap: control.gapSm, fontSize: control.textSm },
  md: { minHeight: control.hMd, minWidth: control.hMd, gap: control.gapMd, fontSize: control.textMd },
  lg: { minHeight: control.hLg, minWidth: control.hLg, gap: control.gapLg, fontSize: control.textLg },

  mark: {
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: "var(--wlkr-checkbox-edge)",
    borderRadius: radius.sm,
    backgroundColor: "var(--wlkr-checkbox-fill)",
    color: color.actionPrimaryInk,
    transitionProperty: { default: "border-color, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  markXs: { width: control.iconXs, height: control.iconXs },
  markSm: { width: control.iconSm, height: control.iconSm },
  markMd: { width: control.iconMd, height: control.iconMd },
  markLg: { width: control.iconLg, height: control.iconLg },

  indicator: { display: "grid", placeItems: "center" },
  /** The tick fills the box inside its border. */
  iconXs: { width: `calc(${control.iconXs} - ${control.border} * 2)`, height: `calc(${control.iconXs} - ${control.border} * 2)` },
  iconSm: { width: `calc(${control.iconSm} - ${control.border} * 2)`, height: `calc(${control.iconSm} - ${control.border} * 2)` },
  iconMd: { width: `calc(${control.iconMd} - ${control.border} * 2)`, height: `calc(${control.iconMd} - ${control.border} * 2)` },
  iconLg: { width: `calc(${control.iconLg} - ${control.border} * 2)`, height: `calc(${control.iconLg} - ${control.border} * 2)` },
  hidden: { display: "none" },

  label: { minWidth: 0, overflowWrap: "anywhere" },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const
const markStyle = { xs: styles.markXs, sm: styles.markSm, default: styles.markMd, lg: styles.markLg } as const
const iconStyle = { xs: styles.iconXs, sm: styles.iconSm, default: styles.iconMd, lg: styles.iconLg } as const

const isInvalid = (value: React.AriaAttributes["aria-invalid"]) => value === true || value === "true" || value === "grammar" || value === "spelling"

/** An independent choice with checked, unchecked and mixed states on the control scale. */
export function Checkbox({ size = "default", checked, defaultChecked = false, onCheckedChange, className, xstyle, children, ...props }: CheckboxProps) {
  // The box and its tick follow the state, so it is tracked here and handed to Radix.
  const [inner, setInner] = React.useState<CheckedState>(defaultChecked)
  const state = checked ?? inner
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    state === false ? styles.unchecked : styles.checked,
    isInvalid(props["aria-invalid"]) && styles.invalid,
    props.disabled && styles.still,
    xstyle,
  )
  return (
    <CheckboxPrimitive.Root {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-size={size} checked={state} defaultChecked={defaultChecked} onCheckedChange={next => {
      if (checked === undefined) setInner(next)
      onCheckedChange?.(next)
    }}>
      <span {...stylex.props(styles.mark, markStyle[size])} aria-hidden="true">
        <CheckboxPrimitive.Indicator {...stylex.props(styles.indicator)}>
          <Check {...stylex.props(iconStyle[size], state === "indeterminate" && styles.hidden)} />
          <Minus {...stylex.props(iconStyle[size], state !== "indeterminate" && styles.hidden)} />
        </CheckboxPrimitive.Indicator>
      </span>
      {children != null && <span {...stylex.props(styles.label)}>{children}</span>}
    </CheckboxPrimitive.Root>
  )
}
