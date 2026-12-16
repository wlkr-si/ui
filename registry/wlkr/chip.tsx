"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, space, weight } from "./tokens.stylex"

export type ChipSize = "xs" | "sm"
/** A swatch is a leading dot: `true` reads `--wlkr-chip-color` from the chip or an ancestor, a string is the colour itself. */
type ChipDecoration = { swatch?: boolean | string; icon?: never } | { swatch?: never; icon?: React.ReactNode }

type ToggleChipProps = Omit<React.ComponentProps<"button">, "style"> & {
  as?: "button"
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
}

type StaticChipProps = Omit<React.ComponentProps<"span">, "style"> & {
  as: "span"
  pressed?: never
  defaultPressed?: never
  onPressedChange?: never
  "aria-pressed"?: never
  disabled?: never
}

type SharedChipProps = ChipDecoration & {
  size?: ChipSize
  /** Where the chip sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type ChipProps = SharedChipProps & (ToggleChipProps | StaticChipProps)

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: "center",
    maxWidth: "100%",
    paddingBlock: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.full,
    backgroundColor: color.fillSubtle,
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  xs: { "--wlkr-icon-size": control.iconXs, height: control.hXs, paddingInline: control.pxXs, gap: control.gapXs, fontSize: control.textXs },
  sm: { "--wlkr-icon-size": control.iconSm, height: control.hSm, paddingInline: control.pxSm, gap: control.gapSm, fontSize: control.textSm },

  button: {
    cursor: { default: "pointer", ":disabled": "default" },
    opacity: { default: null, ":disabled": faded.opacity },
    transitionProperty: { default: "color, border-color, background-color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    transform: { default: null, ":active": { default: `scale(${press.scale})`, ":disabled": "none", [media.reducedMotion]: "none" } },
  },
  unpressed: { color: color.contentSecondary },
  hoverable: {
    borderColor: { default: "currentColor", [media.hover]: { default: "currentColor", ":hover": { default: color.borderStrong, ":disabled": "currentColor" } } },
    backgroundColor: { default: color.fillSubtle, [media.hover]: { default: color.fillSubtle, ":hover": { default: color.fillHover, ":disabled": color.fillSubtle } } },
  },
  pressed: { backgroundColor: color.fillActive },
  /** `aria-disabled` looks and behaves like `disabled` but keeps the chip focusable. */
  blocked: { opacity: faded.opacity, cursor: "default", transform: null },
  /** Disabled chips leave the press to the page, as the CSS version did. */
  still: { transform: null },

  label: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  icon: { display: "inline-flex", flex: "none" },
  swatch: {
    boxSizing: "border-box",
    flex: "none",
    width: space[2],
    height: space[2],
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    borderRadius: radius.full,
    backgroundColor: "var(--wlkr-chip-color)",
  },
  swatchColor: (value: string) => ({ backgroundColor: value }),
})

const sizeStyle = { xs: styles.xs, sm: styles.sm } as const
const join = (own: string | undefined, extra: string | undefined) => extra ? `${own ?? ""} ${extra}` : own

function ToggleChip({
  as: Tag = "button", pressed, defaultPressed = true, onPressedChange, onClick, type = "button",
  "aria-pressed": ariaPressed, "aria-disabled": ariaDisabled, size = "sm", xstyle, className, ...props
}: ToggleChipProps & { size?: ChipSize; xstyle?: LayoutStyles }) {
  const [inner, setInner] = React.useState(defaultPressed)
  const selected = pressed ?? (ariaPressed === undefined ? inner : ariaPressed === true || ariaPressed === "true")
  const blocked = ariaDisabled === true || ariaDisabled === "true"
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    styles.button,
    selected ? styles.pressed : styles.unpressed,
    !selected && !blocked && styles.hoverable,
    blocked && styles.blocked,
    props.disabled && styles.still,
    xstyle,
  )

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (blocked) {
      event.preventDefault()
      return
    }
    onClick?.(event)
    if (event.defaultPrevented) return
    if (pressed === undefined && ariaPressed === undefined) setInner(!selected)
    onPressedChange?.(!selected)
  }

  return <Tag {...props} {...sx} className={join(sx.className, className)} data-size={size} type={type} aria-pressed={selected} aria-disabled={ariaDisabled} onClick={handleClick} />
}

/** A small pill that toggles a filter, or labels a series when rendered as a span. */
export function Chip({ size = "sm", swatch, icon, className, xstyle, children, ...props }: ChipProps) {
  const content = <>
    {swatch && <span aria-hidden="true" {...stylex.props(styles.swatch, typeof swatch === "string" && styles.swatchColor(swatch))} />}
    {icon && <span aria-hidden="true" data-wlkr-icons="" {...stylex.props(styles.icon)}>{icon}</span>}
    <span {...stylex.props(styles.label)}>{children}</span>
  </>

  if (props.as === "span") {
    const { as: Tag, ...spanProps } = props
    const sx = stylex.props(styles.root, sizeStyle[size], xstyle)
    return <Tag {...spanProps} {...sx} className={join(sx.className, className)} data-size={size}>{content}</Tag>
  }

  return <ToggleChip {...props} size={size} xstyle={xstyle} className={className}>{content}</ToggleChip>
}
