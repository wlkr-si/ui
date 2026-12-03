"use client"

import type * as React from "react"
import { Check, Minus } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type CheckboxSize = "xs" | "sm" | "default" | "lg"

export type CheckboxProps = Omit<React.ComponentProps<typeof CheckboxPrimitive.Root>, "asChild" | "dangerouslySetInnerHTML"> & {
  size?: CheckboxSize
}

const styles = `
.wlkr-checkbox {
  -webkit-tap-highlight-color: transparent; touch-action: manipulation; -webkit-user-select: none; user-select: none;
  --wlkr-checkbox-h: var(--wlkr-control-h-md);
  --wlkr-checkbox-mark: var(--wlkr-control-icon-md);
  --wlkr-checkbox-gap: var(--wlkr-control-gap-md);
  box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center;
  gap: var(--wlkr-checkbox-gap); min-height: var(--wlkr-checkbox-h); min-width: var(--wlkr-checkbox-h); max-width: 100%;
  padding: 0; border: 0; border-radius: var(--wlkr-radius-md); background: transparent;
  color: var(--wlkr-content-primary); cursor: pointer; text-align: start;
  font-family: inherit; font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-checkbox[data-size=xs] {
  --wlkr-checkbox-h: var(--wlkr-control-h-xs); --wlkr-checkbox-mark: var(--wlkr-control-icon-xs);
  --wlkr-checkbox-gap: var(--wlkr-control-gap-xs); font-size: var(--wlkr-control-text-xs);
}
.wlkr-checkbox[data-size=sm] {
  --wlkr-checkbox-h: var(--wlkr-control-h-sm); --wlkr-checkbox-mark: var(--wlkr-control-icon-sm);
  --wlkr-checkbox-gap: var(--wlkr-control-gap-sm); font-size: var(--wlkr-control-text-sm);
}
.wlkr-checkbox[data-size=lg] {
  --wlkr-checkbox-h: var(--wlkr-control-h-lg); --wlkr-checkbox-mark: var(--wlkr-control-icon-lg);
  --wlkr-checkbox-gap: var(--wlkr-control-gap-lg); font-size: var(--wlkr-control-text-lg);
}
.wlkr-checkbox-mark {
  box-sizing: border-box; display: inline-grid; place-items: center; flex: none;
  width: var(--wlkr-checkbox-mark); height: var(--wlkr-checkbox-mark);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-sm);
  color: var(--wlkr-action-primary-ink);
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-checkbox-indicator { display: grid; place-items: center; }
.wlkr-checkbox-indicator svg {
  width: calc(var(--wlkr-checkbox-mark) - var(--wlkr-control-border) * 2);
  height: calc(var(--wlkr-checkbox-mark) - var(--wlkr-control-border) * 2);
}
.wlkr-checkbox-indicator[data-state=checked] svg:last-child,
.wlkr-checkbox-indicator[data-state=indeterminate] svg:first-child { display: none; }
.wlkr-checkbox-label { min-width: 0; overflow-wrap: anywhere; }
.wlkr-checkbox[data-state=checked] .wlkr-checkbox-mark,
.wlkr-checkbox[data-state=indeterminate] .wlkr-checkbox-mark {
  background: var(--wlkr-action-primary); border-color: var(--wlkr-action-primary);
}
.wlkr-checkbox:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-checkbox:enabled:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-checkbox:disabled { opacity: var(--wlkr-disabled-opacity); cursor: default; }
@media (hover: hover) and (pointer: fine) {
  .wlkr-checkbox:where(:enabled[data-state=unchecked]:hover) .wlkr-checkbox-mark { background: var(--wlkr-fill-hover); border-color: var(--wlkr-border-strong); }
  .wlkr-checkbox:enabled:is([data-state=checked],[data-state=indeterminate]):hover .wlkr-checkbox-mark { background: var(--wlkr-action-primary-hover); }
}
.wlkr-checkbox:is([aria-invalid=true],[aria-invalid=grammar],[aria-invalid=spelling]) .wlkr-checkbox-mark { border-color: var(--wlkr-danger); }
@media (prefers-reduced-motion: reduce) {
  .wlkr-checkbox, .wlkr-checkbox-mark { transition: none; }
  .wlkr-checkbox:enabled:active { transform: none; }
}
`

export function Checkbox({ size = "default", className, children, ...props }: CheckboxProps) {
  return <>
    <style href="wlkr-checkbox" precedence="default">{styles}</style>
    <CheckboxPrimitive.Root {...props} data-size={size} className={cn("wlkr-checkbox", className)}>
      <span className="wlkr-checkbox-mark" aria-hidden="true">
        <CheckboxPrimitive.Indicator className="wlkr-checkbox-indicator">
          <Check /><Minus />
        </CheckboxPrimitive.Indicator>
      </span>
      {children != null && <span className="wlkr-checkbox-label">{children}</span>}
    </CheckboxPrimitive.Root>
  </>
}
