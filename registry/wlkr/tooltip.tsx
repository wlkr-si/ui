"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type TooltipSide = "top" | "right" | "bottom" | "left"
export type TooltipProps = Omit<React.ComponentProps<typeof TooltipPrimitive.Trigger>, "children" | "asChild"> & {
  /** A few words naming or explaining the trigger. */
  label: React.ReactNode
  /** The single focusable element the tooltip describes. */
  children: React.ReactElement
  side?: TooltipSide
  align?: "start" | "center" | "end"
  /** Milliseconds the pointer rests before it shows. Defaults to the provider's. */
  delay?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

const styles = `
.wlkr-tooltip {
  --wlkr-tooltip-max-width: 240px;
  --wlkr-tooltip-x: 0px;
  --wlkr-tooltip-y: 0px;
  --wlkr-tooltip-scale: .97;
  box-sizing: border-box; z-index: var(--wlkr-z-overlay); display: flex; align-items: center;
  min-height: var(--wlkr-control-h-sm); max-width: min(var(--wlkr-tooltip-max-width), 100vw - var(--wlkr-space-4));
  padding: var(--wlkr-space-1);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-family: inherit; font-size: var(--wlkr-text-xs); font-weight: var(--wlkr-weight-medium); line-height: 1.4; overflow-wrap: anywhere;
}
.wlkr-tooltip[data-sheet] { z-index: var(--wlkr-z-modal); }
.wlkr-tooltip-label { padding: 0 var(--wlkr-space-1_5); }

.wlkr-tooltip[data-side=bottom] { --wlkr-tooltip-y: calc(-1 * var(--wlkr-space-0_5)); }
.wlkr-tooltip[data-side=top] { --wlkr-tooltip-y: var(--wlkr-space-0_5); }
.wlkr-tooltip[data-side=right] { --wlkr-tooltip-x: calc(-1 * var(--wlkr-space-0_5)); }
.wlkr-tooltip[data-side=left] { --wlkr-tooltip-x: var(--wlkr-space-0_5); }
/* Only the first tooltip eases in, quickly and out of its trigger; moving along a toolbar shows the next one at once. Closing is quicker still. */
.wlkr-tooltip { transform-origin: var(--wlkr-tooltip-origin); }
.wlkr-tooltip[data-state=delayed-open] { animation: wlkr-tooltip-in var(--wlkr-duration-fast) var(--wlkr-ease-out); }
.wlkr-tooltip[data-state=closed] { animation: wlkr-tooltip-out var(--wlkr-duration-instant) var(--wlkr-ease-out) forwards; }
@keyframes wlkr-tooltip-in { from { opacity: 0; transform: translate(var(--wlkr-tooltip-x), var(--wlkr-tooltip-y)) scale(var(--wlkr-tooltip-scale)); } }
@keyframes wlkr-tooltip-out { to { opacity: 0; transform: translate(var(--wlkr-tooltip-x), var(--wlkr-tooltip-y)) scale(var(--wlkr-tooltip-scale)); } }
/* Reduced motion keeps the fade and drops the movement. */
@media (prefers-reduced-motion: reduce) {
  .wlkr-tooltip[data-side] { --wlkr-tooltip-x: 0px; --wlkr-tooltip-y: 0px; --wlkr-tooltip-scale: 1; }
}
`

const Provided = React.createContext(false)

/** Shares one delay between neighbouring tooltips: after the first shows, the next ones follow at once. Put it around a toolbar or an icon rail. */
export function TooltipProvider({ delay = 300, children }: { delay?: number; children: React.ReactNode }) {
  return <TooltipPrimitive.Provider delayDuration={delay}>
    <Provided.Provider value>{children}</Provided.Provider>
  </TooltipPrimitive.Provider>
}

/** Panels render in a portal, so remember where they were opened from: a forced light or dark panel, or a sheet they must stack above. */
function useOrigin() {
  const [theme, setTheme] = React.useState<string>()
  const [inSheet, setInSheet] = React.useState(false)
  const ref = React.useCallback((node: Element | null) => {
    if (!node) return
    const scope = node.closest(".wlkr-light, .wlkr-dark")
    setTheme(scope ? scope.classList.contains("wlkr-light") ? "wlkr-light" : "wlkr-dark" : undefined)
    setInSheet(Boolean(node.closest(".wlkr-sheet")))
  }, [])
  return { theme, inSheet, ref }
}

/** A short label that appears when its trigger is hovered or focused from the keyboard. Extra props and the ref go to the trigger. */
export function Tooltip({ label, children, side = "top", align = "center", delay, open, defaultOpen = false, onOpenChange, onFocus, ref, ...props }: TooltipProps) {
  const provided = React.useContext(Provided)
  const [inner, setInner] = React.useState(defaultOpen)
  const { theme, inSheet, ref: originRef } = useOrigin()
  // A popover or menu opened by the same trigger takes the space, so the label steps aside.
  const expanded = props["aria-expanded"] === true || props["aria-expanded"] === "true"
  const triggerRef = React.useCallback((node: HTMLButtonElement | null) => {
    originRef(node)
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }, [originRef, ref])

  const tooltip = <TooltipPrimitive.Root delayDuration={delay} open={!expanded && (open ?? inner)} onOpenChange={next => { setInner(next); onOpenChange?.(next) }}>
    <TooltipPrimitive.Trigger
      asChild
      {...props}
      ref={triggerRef}
      onFocus={event => {
        onFocus?.(event)
        // Focus handed back after a click should not reopen the label; keyboard focus should.
        if (!event.currentTarget.matches(":focus-visible")) event.preventDefault()
      }}
    >
      {children}
    </TooltipPrimitive.Trigger>
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content className={cn("wlkr-tooltip", theme)} style={{ "--wlkr-tooltip-origin": "var(--radix-tooltip-content-transform-origin)" } as React.CSSProperties} data-sheet={inSheet || undefined} side={side} align={align} sideOffset={6} collisionPadding={8}>
        <span className="wlkr-tooltip-label">{label}</span>
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  </TooltipPrimitive.Root>

  return <>
    <style href="wlkr-tooltip" precedence="default">{styles}</style>
    {provided ? tooltip : <TooltipProvider delay={delay}>{tooltip}</TooltipProvider>}
  </>
}
