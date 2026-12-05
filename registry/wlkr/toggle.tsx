"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type ToggleSize = "xs" | "sm" | "default" | "lg"
export type ToggleVariant = "ghost" | "outline"
export type ToggleProps = Omit<React.ComponentProps<"button">, "type" | "aria-pressed" | "onChange"> & {
  pressed?: boolean
  defaultPressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  size?: ToggleSize
  variant?: ToggleVariant
}

const styles = `
.wlkr-toggle {
  --wlkr-toggle-h: var(--wlkr-control-h-md);
  --wlkr-toggle-px: var(--wlkr-control-px-md);
  --wlkr-toggle-text: var(--wlkr-control-text-md);
  --wlkr-toggle-icon: var(--wlkr-control-icon-md);
  --wlkr-toggle-gap: var(--wlkr-control-gap-md);
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--wlkr-toggle-gap);
  block-size: var(--wlkr-toggle-h);
  min-inline-size: var(--wlkr-toggle-h);
  padding-inline: var(--wlkr-toggle-px);
  border: var(--wlkr-control-border) solid transparent;
  border-radius: var(--wlkr-radius-md);
  background: transparent;
  color: var(--wlkr-content-secondary);
  font-family: inherit;
  font-size: var(--wlkr-toggle-text);
  font-weight: var(--wlkr-weight-medium);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out), border-color var(--wlkr-duration-fast) var(--wlkr-ease-out), transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-toggle[data-size=xs] { --wlkr-toggle-h: var(--wlkr-control-h-xs); --wlkr-toggle-px: var(--wlkr-control-px-xs); --wlkr-toggle-text: var(--wlkr-control-text-xs); --wlkr-toggle-icon: var(--wlkr-control-icon-xs); --wlkr-toggle-gap: var(--wlkr-control-gap-xs); }
.wlkr-toggle[data-size=sm] { --wlkr-toggle-h: var(--wlkr-control-h-sm); --wlkr-toggle-px: var(--wlkr-control-px-sm); --wlkr-toggle-text: var(--wlkr-control-text-sm); --wlkr-toggle-icon: var(--wlkr-control-icon-sm); --wlkr-toggle-gap: var(--wlkr-control-gap-sm); }
.wlkr-toggle[data-size=lg] { --wlkr-toggle-h: var(--wlkr-control-h-lg); --wlkr-toggle-px: var(--wlkr-control-px-lg); --wlkr-toggle-text: var(--wlkr-control-text-lg); --wlkr-toggle-icon: var(--wlkr-control-icon-lg); --wlkr-toggle-gap: var(--wlkr-control-gap-lg); }
.wlkr-toggle[data-variant=outline] { border-color: var(--wlkr-border-default); }
.wlkr-toggle svg { flex: none; inline-size: var(--wlkr-toggle-icon); block-size: var(--wlkr-toggle-icon); pointer-events: none; }
.wlkr-toggle[aria-pressed=true] { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
.wlkr-toggle[data-variant=outline][aria-pressed=true] { border-color: var(--wlkr-border-strong); }
.wlkr-toggle:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }
.wlkr-toggle:active:not(:disabled) { transform: scale(var(--wlkr-press-scale)); }
.wlkr-toggle:disabled { opacity: var(--wlkr-disabled-opacity); cursor: not-allowed; }
@media (hover: hover) and (pointer: fine) {
  .wlkr-toggle:hover:not(:disabled):not([aria-pressed=true]) { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-toggle { transition: none; }
  .wlkr-toggle:active:not(:disabled) { transform: none; }
}
`

export function Toggle({ pressed, defaultPressed = false, onPressedChange, size = "default", variant = "ghost", className, onClick, ...props }: ToggleProps) {
  const [inner, setInner] = React.useState(defaultPressed)
  const on = pressed ?? inner

  return <>
    <style href="wlkr-toggle" precedence="default">{styles}</style>
    <button
      {...props}
      type="button"
      className={cn("wlkr-toggle", className)}
      data-size={size}
      data-variant={variant}
      aria-pressed={on}
      onClick={event => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (pressed === undefined) setInner(!on)
        onPressedChange?.(!on)
      }}
    />
  </>
}
