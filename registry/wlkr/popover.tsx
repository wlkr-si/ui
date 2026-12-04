"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

export type PopoverSide = "top" | "right" | "bottom" | "left"
/** A popover is a small dialog, so it must be named: by a visible title or by `aria-label`. */
type NameProps = { title: React.ReactNode; "aria-label"?: string } | { title?: undefined; "aria-label": string }

export type PopoverProps = Omit<React.ComponentProps<typeof PopoverPrimitive.Content>, "title" | "asChild" | "forceMount" | "aria-label"> & NameProps & {
  /** The single element that opens the popover, usually a Button. */
  trigger: React.ReactElement
  /** Lets rows that bring their own padding run to the panel's inner edge. */
  flush?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/** Closes the surrounding popover. */
export const PopoverClose = PopoverPrimitive.Close

const styles = `
.wlkr-popover {
  --wlkr-popover-width: 288px;
  --wlkr-popover-x: 0px;
  --wlkr-popover-y: 0px;
  --wlkr-popover-scale: .97;
  box-sizing: border-box; z-index: var(--wlkr-z-overlay); overflow: auto; overscroll-behavior: contain; -webkit-tap-highlight-color: transparent;
  width: min(var(--wlkr-popover-width), 100vw - var(--wlkr-space-4)); max-height: var(--wlkr-popover-room);
  padding: var(--wlkr-space-1);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-family: inherit; font-size: var(--wlkr-text-md); line-height: 1.5; text-align: start; overflow-wrap: anywhere;
}
.wlkr-popover[data-sheet] { z-index: var(--wlkr-z-modal); }
.wlkr-popover-title { margin: 0; padding: var(--wlkr-space-2) var(--wlkr-control-px-md) 0; font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-semibold); line-height: 1.4; }
.wlkr-popover-body { padding: var(--wlkr-space-2) var(--wlkr-control-px-md); }
.wlkr-popover-body[data-flush] { padding: 0; }
.wlkr-popover-title + .wlkr-popover-body[data-flush] { padding-top: var(--wlkr-space-2); }
.wlkr-popover:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

.wlkr-popover[data-side=bottom] { --wlkr-popover-y: calc(-1 * var(--wlkr-space-0_5)); }
.wlkr-popover[data-side=top] { --wlkr-popover-y: var(--wlkr-space-0_5); }
.wlkr-popover[data-side=right] { --wlkr-popover-x: calc(-1 * var(--wlkr-space-0_5)); }
.wlkr-popover[data-side=left] { --wlkr-popover-x: var(--wlkr-space-0_5); }
/* It grows out of its trigger and closes quicker than it opens. */
.wlkr-popover { transform-origin: var(--wlkr-popover-origin); }
.wlkr-popover[data-state=open] { animation: wlkr-popover-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-popover[data-state=closed] { animation: wlkr-popover-out var(--wlkr-duration-fast) var(--wlkr-ease-out) forwards; }
@keyframes wlkr-popover-in { from { opacity: 0; transform: translate(var(--wlkr-popover-x), var(--wlkr-popover-y)) scale(var(--wlkr-popover-scale)); } }
@keyframes wlkr-popover-out { to { opacity: 0; transform: translate(var(--wlkr-popover-x), var(--wlkr-popover-y)) scale(var(--wlkr-popover-scale)); } }
/* Reduced motion keeps the fade and drops the movement. */
@media (prefers-reduced-motion: reduce) {
  .wlkr-popover[data-side] { --wlkr-popover-x: 0px; --wlkr-popover-y: 0px; --wlkr-popover-scale: 1; }
}
`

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

/** A floating panel anchored to its trigger, for details and small settings that don't need to stop the page. */
export function Popover({
  trigger, title, flush = false, open, defaultOpen, onOpenChange, children, className, style,
  side = "bottom", align = "center", sideOffset = 6, collisionPadding = 8, ...props
}: PopoverProps) {
  const titleId = React.useId()
  const { theme, inSheet, ref: originRef } = useOrigin()
  return <>
    <style href="wlkr-popover" precedence="default">{styles}</style>
    <PopoverPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverPrimitive.Trigger asChild ref={originRef}>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          aria-labelledby={title && !props["aria-label"] ? titleId : undefined}
          {...props}
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
          className={cn("wlkr-popover", theme, className)}
          data-sheet={inSheet || undefined}
          // The room left on screen is measured at run time, so it arrives here and not from a token.
          style={{ "--wlkr-popover-room": "var(--radix-popover-content-available-height)", "--wlkr-popover-origin": "var(--radix-popover-content-transform-origin)", ...style } as React.CSSProperties}
        >
          {title && <h2 id={titleId} className="wlkr-popover-title">{title}</h2>}
          <div className="wlkr-popover-body" data-flush={flush || undefined}>{children}</div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  </>
}
