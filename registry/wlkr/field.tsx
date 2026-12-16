import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, space, text, weight } from "./tokens.stylex"

type ControlProps = Pick<React.AriaAttributes, "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid"> & {
  id?: string
}

export type FieldProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  children: React.ReactElement<ControlProps>
  /** Where the field sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    display: "grid",
    justifyItems: "start",
    gap: space["1_5"],
    minWidth: 0,
    maxWidth: "100%",
    color: color.contentPrimary,
    fontFamily: "inherit",
  },
  label: {
    fontSize: control.textMd,
    fontWeight: weight.medium,
    lineHeight: 1.25,
    overflowWrap: "anywhere",
  },
  message: {
    margin: 0,
    fontSize: text.xs,
    lineHeight: 1.5,
    overflowWrap: "anywhere",
  },
  hint: { color: color.contentSecondary },
  error: { color: color.danger },
})

/** A label above one control, with an optional hint and error wired to it for assistive technology. */
export function Field({ label, hint, error, children, className, xstyle, ...props }: FieldProps) {
  const id = React.useId()
  const resolved = React.isValidElement(children) ? null : React.Children.toArray(children)
  const control = React.Children.only(resolved?.length === 1 ? resolved[0] : children) as React.ReactElement<ControlProps>
  const controlId = control.props.id ?? `${id}-control`
  const labelId = `${id}-label`
  const hintId = hint != null && typeof hint !== "boolean" && hint !== "" ? `${id}-hint` : undefined
  const errorId = error != null && typeof error !== "boolean" && error !== "" ? `${id}-error` : undefined
  const describedBy = [control.props["aria-describedby"], hintId, errorId].filter(Boolean).join(" ")
  const sx = stylex.props(styles.root, xstyle)

  return <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
    <label id={labelId} htmlFor={controlId} {...stylex.props(styles.label)}>{label}</label>
    {React.cloneElement(control, {
      id: controlId,
      "aria-labelledby": control.props["aria-labelledby"] ?? (control.props["aria-label"] ? undefined : labelId),
      "aria-describedby": describedBy || undefined,
      "aria-invalid": errorId ? true : control.props["aria-invalid"],
    })}
    {hintId && <p id={hintId} {...stylex.props(styles.message, styles.hint)}>{hint}</p>}
    {errorId && <p id={errorId} {...stylex.props(styles.message, styles.error)} aria-live="polite">{error}</p>}
  </div>
}
