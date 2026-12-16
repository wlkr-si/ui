"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type PixelCheckboxProps = Omit<
  React.ComponentPropsWithoutRef<"input">,
  "type" | "checked" | "defaultChecked" | "onChange" | "children" | "size" | "style"
> & {
  /** Controlled checked state. */
  checked?: boolean
  /** Starting state when uncontrolled. */
  defaultChecked?: boolean
  /** Called with the new checked state. */
  onCheckedChange?: (checked: boolean) => void
  /** Shows a single middle row of pixels and reports "mixed". */
  indeterminate?: boolean
  /** Visible label. */
  children?: React.ReactNode
  /** Passed to the native input change event as well. */
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  /** Where the checkbox sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** 4x4 Bayer matrix: the order each pixel lights in. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const BAR = [1, 3, 0, 2]

/** Values only Pixel checkbox has. Its colours follow the app's shadcn names (ink is var(--foreground), rules var(--border),
 *  the box var(--background) and the pixels var(--brand)), with plain fallbacks so it works without a theme. */
const local = {
  gap: ".6em",
  leading: 1.3,
  faded: 0.5,
  box: "18px",
  inset: "2px",
  line: "1px",
  ring: "2px",
  bar: "3px",
  barLift: "-1.5px",
  /** The border turns back to grey only after the last pixel has gone. */
  borderDelay: "120ms",
  /** Each pixel switches in one hard step; its delay sets the dither order. */
  flip: "1ms",
  pixelStep: 16,
  barStep: 40,
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: local.gap,
    cursor: "pointer",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    color: "var(--foreground, currentColor)",
    lineHeight: local.leading,
  },
  rootDisabled: { cursor: "not-allowed", opacity: local.faded },
  /** Visually hidden but still the real, focusable control. */
  input: {
    position: "absolute",
    width: local.line,
    height: local.line,
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    opacity: 0,
  },
  box: {
    position: "relative",
    boxSizing: "border-box",
    flex: "none",
    width: local.box,
    height: local.box,
    padding: local.inset,
    borderWidth: local.line,
    borderStyle: "solid",
    borderColor: { default: "var(--border, currentColor)", [stylex.when.ancestor(":hover")]: "var(--foreground, currentColor)" },
    borderRadius: 0,
    backgroundColor: "var(--background, #fff)",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gridTemplateRows: "repeat(4, 1fr)",
    transitionProperty: { default: "border-color", [media.reducedMotion]: "none" },
    transitionDuration: "0s",
    transitionTimingFunction: "steps(1, end)",
    transitionDelay: local.borderDelay,
    outlineWidth: { default: null, [stylex.when.siblingBefore(":focus-visible")]: local.ring },
    outlineStyle: { default: null, [stylex.when.siblingBefore(":focus-visible")]: "solid" },
    outlineColor: { default: null, [stylex.when.siblingBefore(":focus-visible")]: "var(--brand, #33f282)" },
    outlineOffset: { default: null, [stylex.when.siblingBefore(":focus-visible")]: local.ring },
  },
  /** Checked and mixed boxes turn green at once. */
  boxOn: { borderColor: "var(--brand, #33f282)", transitionDelay: "0s" },
  /** A disabled box ignores hover, and even a checked one greys while the pointer is over it, as before. */
  boxDisabled: { borderColor: "var(--border, currentColor)" },
  boxOnDisabled: { borderColor: { default: "var(--brand, #33f282)", [stylex.when.ancestor(":hover")]: "var(--border, currentColor)" } },
  pixel: {
    borderRadius: 0,
    backgroundColor: "var(--brand, #33f282)",
    opacity: 0,
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.flip,
    transitionTimingFunction: "steps(1, end)",
  },
  pixelOn: { opacity: 1 },
  delay: (delay: string) => ({ transitionDelay: delay }),
  bar: {
    position: "absolute",
    left: local.inset,
    right: local.inset,
    top: "50%",
    height: local.bar,
    marginTop: local.barLift,
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
  },
  label: { minWidth: 0 },
})

/** A checkbox whose box fills with dithered pixels. Built on a real native input. */
export function PixelCheckbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  disabled,
  children,
  className,
  xstyle,
  id,
  onChange,
  ...props
}: PixelCheckboxProps) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [internal, setInternal] = React.useState(defaultChecked)
  const controlled = checked !== undefined
  const isChecked = controlled ? checked : internal

  React.useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate, isChecked])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!controlled) setInternal(event.target.checked)
    onChange?.(event)
    onCheckedChange?.(event.target.checked)
  }

  const state = indeterminate ? "indeterminate" : isChecked ? "checked" : "unchecked"
  const on = state !== "unchecked"
  const sx = stylex.props(styles.root, stylex.defaultMarker(), disabled && styles.rootDisabled, xstyle)

  return (
    <label
      htmlFor={inputId}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-state={state}
      data-disabled={disabled ? "" : undefined}
    >
      <input
        {...props}
        ref={inputRef}
        id={inputId}
        type="checkbox"
        {...stylex.props(styles.input, stylex.defaultMarker())}
        checked={isChecked}
        disabled={disabled}
        onChange={handleChange}
      />
      <span {...stylex.props(styles.box, on && styles.boxOn, disabled && (on ? styles.boxOnDisabled : styles.boxDisabled))} aria-hidden="true">
        {BAYER.map((order, index) => {
          const lit = state === "checked"
          return <span key={index} {...stylex.props(styles.pixel, lit && styles.pixelOn, styles.delay(`${(lit ? order : 15 - order) * local.pixelStep}ms`))} />
        })}
        <span {...stylex.props(styles.bar)}>
          {BAR.map((order, index) => {
            const lit = state === "indeterminate"
            return <span key={index} {...stylex.props(styles.pixel, lit && styles.pixelOn, styles.delay(lit ? `${order * local.barStep}ms` : `${(3 - order) * local.pixelStep}ms`))} />
          })}
        </span>
      </span>
      {children !== undefined && children !== null && <span {...stylex.props(styles.label)}>{children}</span>}
    </label>
  )
}
