"use client"

import type * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type SwitchSize = "xs" | "sm" | "default" | "lg"

export type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, "asChild" | "dangerouslySetInnerHTML"> & {
  size?: SwitchSize
}

const styles = `
.wlkr-switch {
  --wlkr-switch-h: var(--wlkr-control-h-md);
  --wlkr-switch-track: var(--wlkr-control-icon-md);
  --wlkr-switch-gap: var(--wlkr-control-gap-md);
  --wlkr-switch-inset: var(--wlkr-space-0_5);
  box-sizing: border-box; display: inline-flex; align-items: center; gap: var(--wlkr-switch-gap);
  min-height: var(--wlkr-switch-h); max-width: 100%; padding: 0; border: 0; border-radius: var(--wlkr-radius-md);
  background: transparent; color: var(--wlkr-content-primary); cursor: pointer; text-align: start;
  font-family: inherit; font-size: var(--wlkr-control-text-md); font-weight: var(--wlkr-weight-medium); line-height: 1.25;
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-switch[data-size=xs] {
  --wlkr-switch-h: var(--wlkr-control-h-xs); --wlkr-switch-track: var(--wlkr-control-icon-xs);
  --wlkr-switch-gap: var(--wlkr-control-gap-xs); font-size: var(--wlkr-control-text-xs);
}
.wlkr-switch[data-size=sm] {
  --wlkr-switch-h: var(--wlkr-control-h-sm); --wlkr-switch-track: var(--wlkr-control-icon-sm);
  --wlkr-switch-gap: var(--wlkr-control-gap-sm); font-size: var(--wlkr-control-text-sm);
}
.wlkr-switch[data-size=lg] {
  --wlkr-switch-h: var(--wlkr-control-h-lg); --wlkr-switch-track: var(--wlkr-control-icon-lg);
  --wlkr-switch-gap: var(--wlkr-control-gap-lg); font-size: var(--wlkr-control-text-lg);
}
.wlkr-switch-track {
  box-sizing: border-box; position: relative; display: inline-block; flex: none;
  width: calc(var(--wlkr-switch-track) * 2); height: var(--wlkr-switch-track);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-full);
  background: var(--wlkr-fill-secondary); color: var(--wlkr-content-secondary);
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out), background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-switch-thumb {
  position: absolute; inset-block: var(--wlkr-switch-inset); inset-inline-start: var(--wlkr-switch-inset);
  aspect-ratio: 1; border-radius: var(--wlkr-radius-full); background: currentColor;
  transition: inset-inline-start var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-switch[data-state=checked] .wlkr-switch-track {
  background: var(--wlkr-action-primary); border-color: var(--wlkr-action-primary); color: var(--wlkr-action-primary-ink);
}
.wlkr-switch-thumb[data-state=checked] { inset-inline-start: calc(var(--wlkr-switch-track) + var(--wlkr-switch-inset)); }
.wlkr-switch-label { min-width: 0; overflow-wrap: anywhere; }
.wlkr-switch:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset);
}
.wlkr-switch:enabled:active { transform: scale(var(--wlkr-press-scale)); }
.wlkr-switch:disabled { opacity: var(--wlkr-disabled-opacity); cursor: default; }
@media (hover: hover) and (pointer: fine) {
  .wlkr-switch:where(:enabled[data-state=unchecked]:hover) .wlkr-switch-track { border-color: var(--wlkr-border-strong); }
  .wlkr-switch:enabled[data-state=checked]:hover .wlkr-switch-track { background: var(--wlkr-action-primary-hover); }
}
.wlkr-switch:is([aria-invalid=true],[aria-invalid=grammar],[aria-invalid=spelling]) .wlkr-switch-track { border-color: var(--wlkr-danger); }
@media (prefers-reduced-motion: reduce) {
  .wlkr-switch, .wlkr-switch-track, .wlkr-switch-thumb { transition: none; }
  .wlkr-switch:enabled:active { transform: none; }
}
`

export function Switch({ size = "default", className, children, ...props }: SwitchProps) {
  return <>
    <style href="wlkr-switch" precedence="default">{styles}</style>
    <SwitchPrimitive.Root {...props} data-size={size} className={cn("wlkr-switch", className)}>
      <span className="wlkr-switch-track" aria-hidden="true">
        <SwitchPrimitive.Thumb className="wlkr-switch-thumb" />
      </span>
      {children != null && <span className="wlkr-switch-label">{children}</span>}
    </SwitchPrimitive.Root>
  </>
}
