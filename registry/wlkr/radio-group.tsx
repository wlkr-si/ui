"use client"

import type * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type RadioGroupSize = "xs" | "sm" | "default" | "lg"

export type RadioGroupProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, "asChild"> & {
  size?: RadioGroupSize
}

export type RadioGroupItemProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, "asChild" | "dangerouslySetInnerHTML">

const styles = `
.wlkr-radio-group {
  --wlkr-radio-group-h: var(--wlkr-control-h-md);
  --wlkr-radio-group-mark: var(--wlkr-control-icon-md);
  --wlkr-radio-group-gap: var(--wlkr-control-gap-md);
  display: flex; flex-direction: column; align-items: flex-start; max-width: 100%;
  color: var(--wlkr-content-primary); font-family: inherit; font-size: var(--wlkr-control-text-md);
  font-weight: var(--wlkr-weight-medium); line-height: 1.25;
}
.wlkr-radio-group[data-orientation=horizontal] { flex-direction: row; flex-wrap: wrap; column-gap: var(--wlkr-space-4); }
.wlkr-radio-group[data-size=xs] {
  --wlkr-radio-group-h: var(--wlkr-control-h-xs); --wlkr-radio-group-mark: var(--wlkr-control-icon-xs);
  --wlkr-radio-group-gap: var(--wlkr-control-gap-xs); font-size: var(--wlkr-control-text-xs);
}
.wlkr-radio-group[data-size=sm] {
  --wlkr-radio-group-h: var(--wlkr-control-h-sm); --wlkr-radio-group-mark: var(--wlkr-control-icon-sm);
  --wlkr-radio-group-gap: var(--wlkr-control-gap-sm); font-size: var(--wlkr-control-text-sm);
}
.wlkr-radio-group[data-size=lg] {
  --wlkr-radio-group-h: var(--wlkr-control-h-lg); --wlkr-radio-group-mark: var(--wlkr-control-icon-lg);
  --wlkr-radio-group-gap: var(--wlkr-control-gap-lg); font-size: var(--wlkr-control-text-lg);
}
.wlkr-radio-group-item {
  box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: var(--wlkr-radio-group-gap);
  min-height: var(--wlkr-radio-group-h); min-width: var(--wlkr-radio-group-h); max-width: 100%; padding: 0;
  border: 0; border-radius: var(--wlkr-radius-md); background: transparent; color: inherit;
  font: inherit; cursor: pointer; text-align: start;
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-radio-group-mark {
  box-sizing: border-box; display: inline-grid; place-items: center; flex: none;
  width: var(--wlkr-radio-group-mark); height: var(--wlkr-radio-group-mark);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-full);
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-radio-group-indicator {
  width: calc(var(--wlkr-radio-group-mark) / 2); aspect-ratio: 1;
  border-radius: var(--wlkr-radius-full); background: var(--wlkr-action-primary);
}
.wlkr-radio-group-label { min-width: 0; overflow-wrap: anywhere; }
.wlkr-radio-group-item[data-state=checked] .wlkr-radio-group-mark { border-color: var(--wlkr-action-primary); }
.wlkr-radio-group-item:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-radio-group-item:enabled:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-radio-group-item:disabled { opacity: var(--wlkr-disabled-opacity); cursor: default; }
@media (hover: hover) and (pointer: fine) {
  .wlkr-radio-group-item:enabled:hover .wlkr-radio-group-mark { background: var(--wlkr-fill-hover); }
  .wlkr-radio-group-item:where(:enabled[data-state=unchecked]:hover) .wlkr-radio-group-mark { border-color: var(--wlkr-border-strong); }
}
.wlkr-radio-group:is([aria-invalid=true],[aria-invalid=grammar],[aria-invalid=spelling]) .wlkr-radio-group-mark,
.wlkr-radio-group-item:is([aria-invalid=true],[aria-invalid=grammar],[aria-invalid=spelling]) .wlkr-radio-group-mark { border-color: var(--wlkr-danger); }
@media (prefers-reduced-motion: reduce) {
  .wlkr-radio-group-item, .wlkr-radio-group-mark { transition: none; }
  .wlkr-radio-group-item:enabled:active { transform: none; }
}
`

export function RadioGroup({ size = "default", orientation = "vertical", className, ...props }: RadioGroupProps) {
  return <>
    <style href="wlkr-radio-group" precedence="default">{styles}</style>
    <RadioGroupPrimitive.Root {...props} data-size={size} data-orientation={orientation} orientation={orientation} className={cn("wlkr-radio-group", className)} />
  </>
}

export function RadioGroupItem({ className, children, ...props }: RadioGroupItemProps) {
  return <RadioGroupPrimitive.Item {...props} className={cn("wlkr-radio-group-item", className)}>
    <span className="wlkr-radio-group-mark" aria-hidden="true">
      <RadioGroupPrimitive.Indicator className="wlkr-radio-group-indicator" />
    </span>
    {children != null && <span className="wlkr-radio-group-label">{children}</span>}
  </RadioGroupPrimitive.Item>
}
