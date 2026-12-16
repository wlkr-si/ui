"use client"

import * as React from "react"
import { Check, Eye, EyeOff } from "lucide-react"
import { cn } from "@/lib/utils"

export type PasswordRule = {
  /** What the password needs, said as a short phrase: "8 characters or more". */
  label: string
  /** True once the value meets the rule. */
  test: (value: string) => boolean
}

export type PasswordInputProps = Omit<React.ComponentProps<"input">, "size" | "type" | "children" | "dangerouslySetInnerHTML"> & {
  size?: "xs" | "sm" | "default" | "lg"
  /** Rules shown under the field, each ticked off as the value meets it. Leave out for a sign-in field. */
  rules?: readonly PasswordRule[]
  /** Names the list of rules for screen readers. */
  rulesLabel?: string
  /** Accessible name of the show button. Its pressed state says whether the password shows. */
  revealLabel?: string
}

const styles = `
.wlkr-password-input {
  --wlkr-password-input-height: var(--wlkr-control-h-md);
  --wlkr-password-input-text-size: var(--wlkr-control-text-md);
  --wlkr-password-input-icon-size: var(--wlkr-control-icon-md);
  --wlkr-password-input-gap: var(--wlkr-control-gap-md);
  display: grid; gap: var(--wlkr-space-2); min-width: 0; max-width: 100%;
  color: var(--wlkr-content-primary); font-family: inherit;
}
.wlkr-password-input[data-size=xs] {
  --wlkr-password-input-height: var(--wlkr-control-h-xs); --wlkr-password-input-text-size: var(--wlkr-control-text-xs);
  --wlkr-password-input-icon-size: var(--wlkr-control-icon-xs); --wlkr-password-input-gap: var(--wlkr-control-gap-xs);
}
.wlkr-password-input[data-size=sm] {
  --wlkr-password-input-height: var(--wlkr-control-h-sm); --wlkr-password-input-text-size: var(--wlkr-control-text-sm);
  --wlkr-password-input-icon-size: var(--wlkr-control-icon-sm); --wlkr-password-input-gap: var(--wlkr-control-gap-sm);
}
.wlkr-password-input[data-size=lg] {
  --wlkr-password-input-height: var(--wlkr-control-h-lg); --wlkr-password-input-text-size: var(--wlkr-control-text-lg);
  --wlkr-password-input-icon-size: var(--wlkr-control-icon-lg); --wlkr-password-input-gap: var(--wlkr-control-gap-lg);
}
/* The field draws like Input: no box, a wash under the pointer and on focus. */
.wlkr-password-input-row {
  box-sizing: border-box; display: flex; align-items: center; gap: var(--wlkr-password-input-gap);
  min-width: 0; height: var(--wlkr-password-input-height); border-radius: var(--wlkr-radius-md);
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), box-shadow var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-password-input-control {
  flex: 1; min-width: 0; width: 100%; height: 100%; padding: 0; border: 0; background: transparent; outline: none;
  color: inherit; caret-color: var(--wlkr-focus-ring); font-family: inherit;
  font-size: var(--wlkr-password-input-text-size); font-weight: var(--wlkr-weight-medium); line-height: 1;
}
.wlkr-password-input-control::placeholder { color: var(--wlkr-content-tertiary); opacity: 1; }
.wlkr-password-input-control::-ms-reveal { display: none; }
.wlkr-password-input-row:has(> .wlkr-password-input-control:focus) {
  background-color: var(--wlkr-fill-hover); box-shadow: 0 0 0 var(--wlkr-space-1_5) var(--wlkr-fill-hover);
}
.wlkr-password-input-row:has(> .wlkr-password-input-control[aria-invalid=true]) {
  background-color: var(--wlkr-danger-subtle); box-shadow: 0 0 0 var(--wlkr-space-1_5) var(--wlkr-danger-subtle);
}
.wlkr-password-input-row:has(> .wlkr-password-input-control:disabled) { opacity: var(--wlkr-disabled-opacity); }
.wlkr-password-input-reveal {
  position: relative; display: inline-grid; place-items: center; flex: none;
  width: calc(var(--wlkr-password-input-icon-size) + var(--wlkr-password-input-gap) * 2);
  height: calc(var(--wlkr-password-input-icon-size) + var(--wlkr-password-input-gap) * 2);
  padding: 0; border: 0; border-radius: var(--wlkr-radius-sm); background: transparent;
  color: var(--wlkr-content-secondary); cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-password-input-reveal svg { width: var(--wlkr-password-input-icon-size); height: var(--wlkr-password-input-icon-size); }
.wlkr-password-input-reveal:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-password-input-reveal:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }
.wlkr-password-input-reveal:disabled { cursor: default; }
.wlkr-password-input-rules { display: grid; gap: var(--wlkr-space-1); margin: 0; padding: 0; list-style: none; }
.wlkr-password-input-rule {
  display: flex; align-items: flex-start; gap: var(--wlkr-space-2); min-width: 0;
  color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-xs); line-height: 1.5; overflow-wrap: anywhere;
  transition: color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-password-input-rule[data-met] { color: var(--wlkr-content-primary); }
.wlkr-password-input[data-invalid] .wlkr-password-input-rule:not([data-met]) { color: var(--wlkr-danger); }
/* The mark: a dot that becomes a tick. Both sit in one cell so the text never moves. */
.wlkr-password-input-mark {
  display: grid; place-items: center; flex: none;
  width: var(--wlkr-control-icon-xs); height: 1lh;
}
.wlkr-password-input-mark > * { grid-area: 1 / 1; transition: opacity var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out); }
.wlkr-password-input-dot { width: var(--wlkr-space-1); height: var(--wlkr-space-1); border-radius: var(--wlkr-radius-full); background: currentColor; }
.wlkr-password-input-mark svg { width: var(--wlkr-control-icon-xs); height: var(--wlkr-control-icon-xs); color: var(--wlkr-success); }
.wlkr-password-input-rule:not([data-met]) .wlkr-password-input-mark svg { opacity: 0; transform: scale(var(--wlkr-press-scale)); }
.wlkr-password-input-rule[data-met] .wlkr-password-input-dot { opacity: 0; }
.wlkr-password-input-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
@media (hover: hover) and (pointer: fine) {
  .wlkr-password-input-row:hover:has(> .wlkr-password-input-control:enabled:not([aria-invalid=true]):not(:focus)) {
    background-color: var(--wlkr-fill-subtle); box-shadow: 0 0 0 var(--wlkr-space-1_5) var(--wlkr-fill-subtle);
  }
  .wlkr-password-input-reveal:enabled:hover { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
/* A finger needs more room than the icon: the hit area grows past the button's edges. */
@media (pointer: coarse) {
  .wlkr-password-input .wlkr-password-input-control { font-size: var(--wlkr-text-lg); }
  .wlkr-password-input-reveal::before { content: ""; position: absolute; inset: calc(var(--wlkr-space-2) * -1); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-password-input-row, .wlkr-password-input-reveal, .wlkr-password-input-rule, .wlkr-password-input-mark > * { transition: none; }
  .wlkr-password-input-reveal:active, .wlkr-password-input-rule .wlkr-password-input-mark svg { transform: none; }
}
@media (forced-colors: active) {
  .wlkr-password-input-row:has(> .wlkr-password-input-control:focus) { outline: var(--wlkr-control-border) solid Highlight; }
}
`

/** A password field with a show button, and optional rules that tick off as the value meets them. */
export function PasswordInput({
  size = "default", rules, rulesLabel = "The password needs", revealLabel = "Show password",
  className, value, defaultValue, onChange, disabled, readOnly, "aria-describedby": describedBy, ...props
}: PasswordInputProps) {
  const id = React.useId()
  const [shown, setShown] = React.useState(false)
  const [typed, setTyped] = React.useState(String(defaultValue ?? ""))
  const current = value === undefined ? typed : String(value)
  const rulesId = rules?.length ? `${id}-rules` : undefined
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true"

  return <>
    <style href="wlkr-password-input" precedence="default">{styles}</style>
    <div data-size={size} data-invalid={invalid || undefined} className={cn("wlkr-password-input", className)}>
      <span className="wlkr-password-input-row">
        <input
          {...props}
          type={shown ? "text" : "password"}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          readOnly={readOnly}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby={[describedBy, rulesId].filter(Boolean).join(" ") || undefined}
          className="wlkr-password-input-control"
          onChange={event => { setTyped(event.currentTarget.value); onChange?.(event) }}
        />
        <button type="button" className="wlkr-password-input-reveal" aria-label={revealLabel} aria-pressed={shown} disabled={disabled} onClick={() => setShown(open => !open)}>
          {shown ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
        </button>
      </span>
      {rulesId && <ul id={rulesId} className="wlkr-password-input-rules" aria-label={rulesLabel}>
        {rules!.map(rule => {
          const met = rule.test(current)
          return <li key={rule.label} className="wlkr-password-input-rule" data-met={met || undefined}>
            <span className="wlkr-password-input-mark" aria-hidden="true"><span className="wlkr-password-input-dot" /><Check /></span>
            <span>{rule.label}<span className="wlkr-password-input-sr">{met ? ", done" : ", not yet"}</span></span>
          </li>
        })}
      </ul>}
    </div>
  </>
}
