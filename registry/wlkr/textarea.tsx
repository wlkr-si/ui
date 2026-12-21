import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, media, radius, space, weight } from "./tokens.stylex"

export type TextareaSize = "xs" | "sm" | "default" | "lg"

export type TextareaProps = Omit<React.ComponentProps<"textarea">, "style"> & {
  size?: TextareaSize
  /** Where the textarea sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "block",
    minWidth: 0,
    maxWidth: "100%",
    paddingInline: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: radius.md,
    // No grip: where the browser can, the field grows with what is written in it.
    backgroundColor: { default: "transparent", ":focus": color.fillHover },
    boxShadow: { default: null, ":focus": `0 0 0 ${space["1_5"]} ${color.fillHover}` },
    outline: { default: null, ":focus": "none" },
    color: color.contentPrimary,
    // eslint-disable-next-line @stylexjs/valid-styles -- the theme sets light or dark here; the rule only knows keywords
    colorScheme: "var(--wlkr-color-scheme)",
    resize: "none",
    fieldSizing: "content",
    caretColor: color.focusRing,
    fontFamily: "inherit",
    fontWeight: weight.medium,
    transitionProperty: { default: "background-color, box-shadow", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    "::placeholder": { color: color.contentTertiary, opacity: 1 },
  },
  /** Line height is one and a half times the text; the padding centres one line in the control height. */
  xs: {
    minHeight: control.hXs,
    paddingBlock: `calc((${control.hXs} - ${control.textXs} * 1.5) / 2 - ${control.border})`,
    fontSize: control.fieldTextXs,
    lineHeight: `calc(${control.textXs} * 1.5)`,
  },
  sm: {
    minHeight: control.hSm,
    paddingBlock: `calc((${control.hSm} - ${control.textSm} * 1.5) / 2 - ${control.border})`,
    fontSize: control.fieldTextSm,
    lineHeight: `calc(${control.textSm} * 1.5)`,
  },
  md: {
    minHeight: control.hMd,
    paddingBlock: `calc((${control.hMd} - ${control.textMd} * 1.5) / 2 - ${control.border})`,
    fontSize: control.fieldTextMd,
    lineHeight: `calc(${control.textMd} * 1.5)`,
  },
  lg: {
    minHeight: control.hLg,
    paddingBlock: `calc((${control.hLg} - ${control.textLg} * 1.5) / 2 - ${control.border})`,
    fontSize: control.fieldTextLg,
    lineHeight: `calc(${control.textLg} * 1.5)`,
  },
  /** Hover tints an editable field; focus keeps its own tint while the pointer is over it. */
  hoverable: {
    backgroundColor: {
      default: "transparent",
      ":focus": color.fillHover,
      [media.hover]: { default: null, ":hover": color.fillSubtle, ":focus": color.fillHover },
    },
    boxShadow: {
      default: null,
      ":focus": `0 0 0 ${space["1_5"]} ${color.fillHover}`,
      [media.hover]: { default: null, ":hover": `0 0 0 ${space["1_5"]} ${color.fillSubtle}`, ":focus": `0 0 0 ${space["1_5"]} ${color.fillHover}` },
    },
  },
  invalid: {
    backgroundColor: color.dangerSubtle,
    boxShadow: `0 0 0 ${space["1_5"]} ${color.dangerSubtle}`,
  },
  disabled: { opacity: faded.opacity },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const

/** A multiline text field on the control scale. It grows with its text where the browser allows. */
export function Textarea({ size = "default", rows = 3, className, xstyle, ...props }: TextareaProps) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true" || props["aria-invalid"] === "grammar" || props["aria-invalid"] === "spelling"
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    !props.disabled && styles.hoverable,
    invalid && styles.invalid,
    props.disabled && styles.disabled,
    xstyle,
  )
  return <textarea {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} rows={rows} data-size={size} />
}
