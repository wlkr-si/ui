"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, space, weight } from "./tokens.stylex"

export type RadioGroupSize = "xs" | "sm" | "default" | "lg"

export type RadioGroupProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, "asChild" | "style"> & {
  size?: RadioGroupSize
  /** Where the group sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type RadioGroupItemProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, "asChild" | "dangerouslySetInnerHTML" | "style"> & {
  /** Where the choice sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only Radio Group has. Everything else comes from the tokens. */
const local = {
  leading: 1.25,
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    maxWidth: "100%",
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: local.leading,
  },
  horizontal: { flexDirection: "row", flexWrap: "wrap", columnGap: space[4] },
  rootXs: { fontSize: control.textXs },
  rootSm: { fontSize: control.textSm },
  rootMd: { fontSize: control.textMd },
  rootLg: { fontSize: control.textLg },

  item: {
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
    color: "inherit",
    font: "inherit",
    cursor: { default: "pointer", ":disabled": "default" },
    textAlign: "start",
    opacity: { default: null, ":disabled": faded.opacity },
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    transform: { default: null, ":active": { default: `scale(${press.scale})`, ":disabled": "none", [media.reducedMotion]: "none" } },
    /** The circle takes its fill from the choice, so hovering anywhere on the label changes it. */
    "--wlkr-radio-group-fill": { default: "transparent", [media.hover]: { default: "transparent", ":hover": { default: color.fillHover, ":disabled": "transparent" } } },
  },
  unchecked: {
    "--wlkr-radio-group-edge": { default: color.borderDefault, [media.hover]: { default: color.borderDefault, ":hover": { default: color.borderStrong, ":disabled": color.borderDefault } } },
  },
  checked: { "--wlkr-radio-group-edge": color.actionPrimary },
  invalid: { "--wlkr-radio-group-edge": color.danger },
  /** Disabled choices leave the press to the page, as the CSS version did. */
  still: { transform: null },
  itemXs: { gap: control.gapXs, minHeight: control.hXs, minWidth: control.hXs },
  itemSm: { gap: control.gapSm, minHeight: control.hSm, minWidth: control.hSm },
  itemMd: { gap: control.gapMd, minHeight: control.hMd, minWidth: control.hMd },
  itemLg: { gap: control.gapLg, minHeight: control.hLg, minWidth: control.hLg },

  mark: {
    boxSizing: "border-box",
    display: "inline-grid",
    placeItems: "center",
    flex: "none",
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: "var(--wlkr-radio-group-edge)",
    borderRadius: radius.full,
    backgroundColor: "var(--wlkr-radio-group-fill)",
    transitionProperty: { default: "border-color, background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  markXs: { width: control.iconXs, height: control.iconXs },
  markSm: { width: control.iconSm, height: control.iconSm },
  markMd: { width: control.iconMd, height: control.iconMd },
  markLg: { width: control.iconLg, height: control.iconLg },

  indicator: { aspectRatio: 1, borderRadius: radius.full, backgroundColor: color.actionPrimary },
  /** The dot is half the circle. */
  dotXs: { width: `calc(${control.iconXs} / 2)` },
  dotSm: { width: `calc(${control.iconSm} / 2)` },
  dotMd: { width: `calc(${control.iconMd} / 2)` },
  dotLg: { width: `calc(${control.iconLg} / 2)` },

  label: { minWidth: 0, overflowWrap: "anywhere" },
})

const rootSize = { xs: styles.rootXs, sm: styles.rootSm, default: styles.rootMd, lg: styles.rootLg } as const
const itemSize = { xs: styles.itemXs, sm: styles.itemSm, default: styles.itemMd, lg: styles.itemLg } as const
const markSize = { xs: styles.markXs, sm: styles.markSm, default: styles.markMd, lg: styles.markLg } as const
const dotSize = { xs: styles.dotXs, sm: styles.dotSm, default: styles.dotMd, lg: styles.dotLg } as const

const isInvalid = (value: React.AriaAttributes["aria-invalid"]) => value === true || value === "true" || value === "grammar" || value === "spelling"

/** The group's size, selection and validity, which every choice styles itself from. */
const GroupContext = React.createContext<{ size: RadioGroupSize; value: string | null; invalid: boolean; disabled: boolean }>({ size: "default", value: null, invalid: false, disabled: false })

/** One choice from a visible set, on the control scale, vertical or in a row. */
export function RadioGroup({ size = "default", orientation = "vertical", value, defaultValue, onValueChange, className, xstyle, ...props }: RadioGroupProps) {
  // Each circle follows the selection, so it is tracked here and handed to Radix.
  const [inner, setInner] = React.useState<string | null>(defaultValue ?? null)
  const current = value !== undefined ? value : inner
  const invalid = isInvalid(props["aria-invalid"])
  const disabled = props.disabled ?? false
  const context = React.useMemo(() => ({ size, value: current, invalid, disabled }), [size, current, invalid, disabled])
  const sx = stylex.props(styles.root, orientation === "horizontal" && styles.horizontal, rootSize[size], xstyle)
  return (
    <GroupContext.Provider value={context}>
      <RadioGroupPrimitive.Root {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-size={size} data-orientation={orientation} orientation={orientation} value={current} defaultValue={defaultValue} onValueChange={next => {
        if (value === undefined) setInner(next)
        onValueChange?.(next)
      }} />
    </GroupContext.Provider>
  )
}

export function RadioGroupItem({ className, xstyle, children, ...props }: RadioGroupItemProps) {
  const group = React.useContext(GroupContext)
  const checked = group.value === props.value
  const sx = stylex.props(
    styles.item,
    itemSize[group.size],
    checked ? styles.checked : styles.unchecked,
    (group.invalid || isInvalid(props["aria-invalid"])) && styles.invalid,
    (group.disabled || props.disabled) && styles.still,
    xstyle,
  )
  return (
    <RadioGroupPrimitive.Item {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <span {...stylex.props(styles.mark, markSize[group.size])} aria-hidden="true">
        <RadioGroupPrimitive.Indicator {...stylex.props(styles.indicator, dotSize[group.size])} />
      </span>
      {children != null && <span {...stylex.props(styles.label)}>{children}</span>}
    </RadioGroupPrimitive.Item>
  )
}
