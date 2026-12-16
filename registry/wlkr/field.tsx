import * as React from "react"
import { cn } from "@/lib/utils"

type ControlProps = Pick<React.AriaAttributes, "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid"> & {
  id?: string
}

export type FieldProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  /** A link or small action set beside the label, such as "Forgot password?". It sits outside the label, so clicking the label still focuses the control. */
  action?: React.ReactNode
  children: React.ReactElement<ControlProps>
}

const styles = `
.wlkr-field {
  display: grid; justify-items: start; gap: var(--wlkr-space-1_5); min-width: 0; max-width: 100%;
  color: var(--wlkr-content-primary); font-family: inherit;
}
.wlkr-field-label {
  font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
  overflow-wrap: anywhere;
}
.wlkr-field-head {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; justify-self: stretch;
  gap: 0 var(--wlkr-space-3); min-width: 0;
}
/* A link button is a control height tall; pull it into the label's line so the row keeps the label's height. */
.wlkr-field-action { display: flex; align-items: center; margin-block: calc(var(--wlkr-space-1_5) * -1); margin-inline-start: auto; }
.wlkr-field-hint, .wlkr-field-error {
  margin: 0; font-size: var(--wlkr-text-xs); line-height: 1.5; overflow-wrap: anywhere;
}
.wlkr-field-hint { color: var(--wlkr-content-secondary); }
.wlkr-field-error { color: var(--wlkr-danger); }
`

export function Field({ label, hint, error, action, children, className, ...props }: FieldProps) {
  const id = React.useId()
  const resolved = React.isValidElement(children) ? null : React.Children.toArray(children)
  const control = React.Children.only(resolved?.length === 1 ? resolved[0] : children) as React.ReactElement<ControlProps>
  const controlId = control.props.id ?? `${id}-control`
  const labelId = `${id}-label`
  const hintId = hint != null && typeof hint !== "boolean" && hint !== "" ? `${id}-hint` : undefined
  const errorId = error != null && typeof error !== "boolean" && error !== "" ? `${id}-error` : undefined
  const describedBy = [control.props["aria-describedby"], hintId, errorId].filter(Boolean).join(" ")
  const labelElement = <label id={labelId} htmlFor={controlId} className="wlkr-field-label">{label}</label>

  return <>
    <style href="wlkr-field" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-field", className)}>
      {action != null && action !== false
        ? <div className="wlkr-field-head">{labelElement}<div className="wlkr-field-action">{action}</div></div>
        : labelElement}
      {React.cloneElement(control, {
        id: controlId,
        "aria-labelledby": control.props["aria-labelledby"] ?? (control.props["aria-label"] ? undefined : labelId),
        "aria-describedby": describedBy || undefined,
        "aria-invalid": errorId ? true : control.props["aria-invalid"],
      })}
      {hintId && <p id={hintId} className="wlkr-field-hint">{hint}</p>}
      {errorId && <p id={errorId} className="wlkr-field-error" aria-live="polite">{error}</p>}
    </div>
  </>
}
