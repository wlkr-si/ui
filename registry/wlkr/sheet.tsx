"use client"

import * as React from "react"
import { X } from "lucide-react"
import { Dialog as SheetPrimitive } from "radix-ui"
import { Button } from "@/registry/wlkr/button"
import { cn } from "@/lib/utils"

export type SheetSide = "left" | "right" | "top" | "bottom"
export type SheetProps = Omit<React.ComponentProps<typeof SheetPrimitive.Content>, "title" | "asChild" | "forceMount"> & {
  /** The single element that opens the sheet, usually a Button. Leave it out to control `open` yourself. */
  trigger?: React.ReactElement
  /** Names the sheet. Hide it visually with `hideTitle`; it is still announced. */
  title: React.ReactNode
  hideTitle?: boolean
  description?: React.ReactNode
  /** Actions pinned to the far end of the sheet. Wrap the ones that close it in `SheetClose asChild`. */
  footer?: React.ReactNode
  /** The edge it slides from. */
  side?: SheetSide
  /** Lets rows that bring their own padding, such as navigation links, run to the panel's inner edge. */
  flush?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  closeLabel?: string
}

/** Closes the surrounding sheet. Wrap navigation links in it with `asChild`. */
export const SheetClose = SheetPrimitive.Close

const styles = `
.wlkr-sheet-scrim { position: fixed; inset: 0; z-index: var(--wlkr-z-modal); background: var(--wlkr-surface-scrim); }
.wlkr-sheet {
  -webkit-tap-highlight-color: transparent;
  --wlkr-sheet-width: 320px;
  --wlkr-sheet-max-height: 85dvh;
  --wlkr-sheet-x: 0px;
  --wlkr-sheet-y: 0px;
  box-sizing: border-box; position: fixed; z-index: var(--wlkr-z-modal); display: flex; flex-direction: column;
  padding: var(--wlkr-space-1);
  border: 0 solid var(--wlkr-border-default);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-family: inherit; text-align: start;
}
.wlkr-sheet:is([data-side=left],[data-side=right]) {
  top: 0; bottom: 0; width: min(var(--wlkr-sheet-width), 100vw - var(--wlkr-space-12));
  padding-top: calc(var(--wlkr-space-1) + env(safe-area-inset-top)); padding-bottom: calc(var(--wlkr-space-1) + env(safe-area-inset-bottom));
}
.wlkr-sheet[data-side=left] { --wlkr-sheet-x: -100%; left: 0; padding-left: env(safe-area-inset-left); border-right-width: var(--wlkr-control-border); border-radius: 0 var(--wlkr-radius-lg) var(--wlkr-radius-lg) 0; }
.wlkr-sheet[data-side=right] { --wlkr-sheet-x: 100%; right: 0; padding-right: env(safe-area-inset-right); border-left-width: var(--wlkr-control-border); border-radius: var(--wlkr-radius-lg) 0 0 var(--wlkr-radius-lg); }
.wlkr-sheet:is([data-side=top],[data-side=bottom]) { left: 0; right: 0; max-height: var(--wlkr-sheet-max-height); }
.wlkr-sheet[data-side=top] { --wlkr-sheet-y: -100%; top: 0; padding-top: calc(var(--wlkr-space-1) + env(safe-area-inset-top)); border-bottom-width: var(--wlkr-control-border); border-radius: 0 0 var(--wlkr-radius-lg) var(--wlkr-radius-lg); }
.wlkr-sheet[data-side=bottom] { --wlkr-sheet-y: 100%; bottom: 0; padding-bottom: calc(var(--wlkr-space-1) + env(safe-area-inset-bottom)); border-top-width: var(--wlkr-control-border); border-radius: var(--wlkr-radius-lg) var(--wlkr-radius-lg) 0 0; }

.wlkr-sheet-header {
  display: grid; flex: none; gap: var(--wlkr-space-1); min-height: var(--wlkr-control-h-sm); padding: var(--wlkr-space-3);
  padding-inline-end: calc(var(--wlkr-space-3) + var(--wlkr-control-h-sm) + var(--wlkr-space-2));
}
.wlkr-sheet-title { margin: 0; font-size: var(--wlkr-text-md); font-weight: var(--wlkr-weight-semibold); line-height: var(--wlkr-control-h-sm); overflow-wrap: anywhere; }
.wlkr-sheet-title[data-hidden] { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.wlkr-sheet-description { margin: 0; color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-sm); line-height: 1.5; overflow-wrap: anywhere; }
.wlkr-sheet-body { box-sizing: border-box; flex: 1 1 auto; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: var(--wlkr-space-1) var(--wlkr-space-3) var(--wlkr-space-3); font-size: var(--wlkr-text-md); line-height: 1.5; overflow-wrap: anywhere; }
.wlkr-sheet-body[data-flush] { padding: var(--wlkr-space-0_5) var(--wlkr-space-0_5) var(--wlkr-space-1); }
.wlkr-sheet-footer { display: flex; flex: none; flex-wrap: wrap; justify-content: flex-end; gap: var(--wlkr-space-2); margin-top: auto; padding: var(--wlkr-space-3); }
.wlkr-sheet > .wlkr-sheet-close { position: absolute; top: calc(var(--wlkr-space-1) + var(--wlkr-space-3)); inset-inline-end: calc(var(--wlkr-space-1) + var(--wlkr-space-3)); }
.wlkr-sheet:is([data-side=left],[data-side=right],[data-side=top]) > .wlkr-sheet-close { margin-top: env(safe-area-inset-top); }
.wlkr-sheet[data-side=bottom] > .wlkr-sheet-close { margin-top: 0; }
.wlkr-sheet:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: calc(-1 * var(--wlkr-focus-width)); }

/* A drawer slides in whole, takes a little longer to arrive than a menu, and leaves quicker than it came. */
.wlkr-sheet[data-state=open] { animation: wlkr-sheet-in var(--wlkr-duration-slow) var(--wlkr-ease-out); }
.wlkr-sheet[data-state=closed] { animation: wlkr-sheet-out var(--wlkr-duration-base) var(--wlkr-ease-out) forwards; }
.wlkr-sheet-scrim[data-state=open] { animation: wlkr-sheet-fade-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-sheet-scrim[data-state=closed] { animation: wlkr-sheet-fade-out var(--wlkr-duration-base) var(--wlkr-ease-out) forwards; }
@keyframes wlkr-sheet-in { from { transform: translate(var(--wlkr-sheet-x), var(--wlkr-sheet-y)); } }
@keyframes wlkr-sheet-out { to { transform: translate(var(--wlkr-sheet-x), var(--wlkr-sheet-y)); } }
@keyframes wlkr-sheet-fade-in { from { opacity: 0; } }
@keyframes wlkr-sheet-fade-out { to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  /* Reduced motion keeps the fade and drops the slide. */
  .wlkr-sheet[data-state=open] { animation: wlkr-sheet-fade-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
  .wlkr-sheet[data-state=closed] { animation: wlkr-sheet-fade-out var(--wlkr-duration-fast) var(--wlkr-ease-out) forwards; }
}
`

/** Panels render in a portal, so carry over a forced light or dark panel from where the sheet was opened. */
function useOrigin() {
  const [theme, setTheme] = React.useState<string>()
  const ref = React.useCallback((node: Element | null) => {
    if (!node) return
    const scope = node.closest(".wlkr-light, .wlkr-dark")
    setTheme(scope ? scope.classList.contains("wlkr-light") ? "wlkr-light" : "wlkr-dark" : undefined)
  }, [])
  return { theme, ref }
}

/** A modal panel that slides in from an edge: navigation on a phone, filters, details. Focus stays inside until it closes. */
export function Sheet({
  trigger, title, hideTitle = false, description, footer, side = "right", flush = false, open, defaultOpen, onOpenChange, closeLabel = "Close",
  children, className, onOpenAutoFocus, onCloseAutoFocus, onEscapeKeyDown, ...props
}: SheetProps) {
  const { theme, ref: originRef } = useOrigin()
  const returnTo = React.useRef<HTMLElement | null>(null)
  return <>
    <style href="wlkr-sheet" precedence="default">{styles}</style>
    <SheetPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <SheetPrimitive.Trigger asChild ref={originRef}>{trigger}</SheetPrimitive.Trigger>}
      <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay className={cn("wlkr-sheet-scrim", theme)} />
        <SheetPrimitive.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          {...props}
          className={cn("wlkr-sheet", theme, className)}
          data-side={side}
          onOpenAutoFocus={event => {
            // Without a trigger there is nothing for focus to go back to, so remember what had it.
            returnTo.current = document.activeElement as HTMLElement | null
            if (!trigger) originRef(returnTo.current)
            onOpenAutoFocus?.(event)
          }}
          onCloseAutoFocus={event => {
            onCloseAutoFocus?.(event)
            if (trigger || event.defaultPrevented) return
            event.preventDefault()
            returnTo.current?.focus()
          }}
          onEscapeKeyDown={event => {
            onEscapeKeyDown?.(event)
            // An open menu inside takes Escape first.
            if (event.target instanceof Element && event.target.closest("[role=menu]")) event.preventDefault()
          }}
        >
          <div className="wlkr-sheet-header">
            <SheetPrimitive.Title className="wlkr-sheet-title" data-hidden={hideTitle || undefined}>{title}</SheetPrimitive.Title>
            {description && <SheetPrimitive.Description className="wlkr-sheet-description">{description}</SheetPrimitive.Description>}
          </div>
          {children && <div className="wlkr-sheet-body" data-flush={flush || undefined}>{children}</div>}
          {footer && <div className="wlkr-sheet-footer">{footer}</div>}
          {/* Last in the tab order, so opening lands on the first link or field. */}
          <SheetPrimitive.Close asChild>
            <Button variant="ghost" size="icon-sm" className="wlkr-sheet-close" aria-label={closeLabel}><X aria-hidden="true" /></Button>
          </SheetPrimitive.Close>
        </SheetPrimitive.Content>
      </SheetPrimitive.Portal>
    </SheetPrimitive.Root>
  </>
}
