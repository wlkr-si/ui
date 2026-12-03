"use client"

import * as React from "react"
import { X } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Button } from "@/registry/wlkr/button"
import { cn } from "@/lib/utils"

export type DialogSize = "sm" | "default" | "lg"
export type DialogProps = Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title" | "asChild" | "forceMount"> & {
  /** The single element that opens the dialog, usually a Button. Leave it out to control `open` yourself. */
  trigger?: React.ReactElement
  /** Names the dialog. */
  title: React.ReactNode
  description?: React.ReactNode
  /** Actions, aligned to the end. Wrap the ones that close the dialog in `DialogClose asChild`. */
  footer?: React.ReactNode
  size?: DialogSize
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  closeLabel?: string
}

/** Closes the surrounding dialog. */
export const DialogClose = DialogPrimitive.Close

const styles = `
.wlkr-dialog-scrim { position: fixed; inset: 0; z-index: var(--wlkr-z-overlay); background: var(--wlkr-surface-scrim); }
.wlkr-dialog {
  --wlkr-dialog-width: 480px;
  --wlkr-dialog-enter-scale: .98;
  box-sizing: border-box; position: fixed; inset: 0; z-index: var(--wlkr-z-overlay); display: flex; flex-direction: column;
  width: min(var(--wlkr-dialog-width), 100vw - var(--wlkr-space-8)); height: fit-content; max-height: calc(100dvh - var(--wlkr-space-8));
  margin: auto; padding: var(--wlkr-space-1);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default); border-radius: var(--wlkr-radius-lg);
  background: var(--wlkr-surface-overlay); color: var(--wlkr-content-primary); box-shadow: var(--wlkr-shadow-overlay);
  font-family: inherit; text-align: start;
}
.wlkr-dialog[data-size=sm] { --wlkr-dialog-width: 360px; }
.wlkr-dialog[data-size=lg] { --wlkr-dialog-width: 640px; }
.wlkr-dialog-scrim[data-sheet], .wlkr-dialog[data-sheet] { z-index: var(--wlkr-z-modal); }

.wlkr-dialog-header {
  display: grid; flex: none; gap: var(--wlkr-space-1); padding: var(--wlkr-space-4) var(--wlkr-space-4) var(--wlkr-space-2);
  padding-inline-end: calc(var(--wlkr-space-4) + var(--wlkr-control-h-sm) + var(--wlkr-space-2));
}
.wlkr-dialog-title { margin: 0; font-size: var(--wlkr-text-xl); font-weight: var(--wlkr-weight-semibold); line-height: var(--wlkr-control-h-sm); letter-spacing: -.01em; overflow-wrap: anywhere; }
.wlkr-dialog-description { margin: 0; color: var(--wlkr-content-secondary); font-size: var(--wlkr-text-md); line-height: 1.5; overflow-wrap: anywhere; }
.wlkr-dialog-body { box-sizing: border-box; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: var(--wlkr-space-2) var(--wlkr-space-4); font-size: var(--wlkr-text-md); line-height: 1.5; overflow-wrap: anywhere; }
.wlkr-dialog-footer { display: flex; flex: none; flex-wrap: wrap; justify-content: flex-end; gap: var(--wlkr-space-2); padding: var(--wlkr-space-2) var(--wlkr-space-4); }
.wlkr-dialog > :nth-last-child(2) { padding-bottom: var(--wlkr-space-4); }
.wlkr-dialog > .wlkr-dialog-close { position: absolute; top: calc(var(--wlkr-space-1) + var(--wlkr-space-4)); inset-inline-end: calc(var(--wlkr-space-1) + var(--wlkr-space-4)); }
.wlkr-dialog:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }

.wlkr-dialog[data-state=open] { animation: wlkr-dialog-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-dialog[data-state=closed] { animation: wlkr-dialog-out var(--wlkr-duration-base) var(--wlkr-ease-out) forwards; }
.wlkr-dialog-scrim[data-state=open] { animation: wlkr-dialog-fade-in var(--wlkr-duration-base) var(--wlkr-ease-out); }
.wlkr-dialog-scrim[data-state=closed] { animation: wlkr-dialog-fade-out var(--wlkr-duration-base) var(--wlkr-ease-out) forwards; }
@keyframes wlkr-dialog-in { from { opacity: 0; transform: translateY(var(--wlkr-space-2)) scale(var(--wlkr-dialog-enter-scale)); } }
@keyframes wlkr-dialog-out { to { opacity: 0; transform: translateY(var(--wlkr-space-2)) scale(var(--wlkr-dialog-enter-scale)); } }
@keyframes wlkr-dialog-fade-in { from { opacity: 0; } }
@keyframes wlkr-dialog-fade-out { to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .wlkr-dialog[data-state], .wlkr-dialog-scrim[data-state] { animation: none; }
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

/** A modal window for one task or decision. Focus stays inside until it closes. */
export function Dialog({
  trigger, title, description, footer, size = "default", open, defaultOpen, onOpenChange, closeLabel = "Close",
  children, className, onOpenAutoFocus, onCloseAutoFocus, onEscapeKeyDown, ...props
}: DialogProps) {
  const { theme, inSheet, ref: originRef } = useOrigin()
  const returnTo = React.useRef<HTMLElement | null>(null)
  return <>
    <style href="wlkr-dialog" precedence="default">{styles}</style>
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <DialogPrimitive.Trigger asChild ref={originRef}>{trigger}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className={cn("wlkr-dialog-scrim", theme)} data-sheet={inSheet || undefined} />
        <DialogPrimitive.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          {...props}
          className={cn("wlkr-dialog", theme, className)}
          data-size={size}
          data-sheet={inSheet || undefined}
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
          <div className="wlkr-dialog-header">
            <DialogPrimitive.Title className="wlkr-dialog-title">{title}</DialogPrimitive.Title>
            {description && <DialogPrimitive.Description className="wlkr-dialog-description">{description}</DialogPrimitive.Description>}
          </div>
          {children && <div className="wlkr-dialog-body">{children}</div>}
          {footer && <div className="wlkr-dialog-footer">{footer}</div>}
          {/* Last in the tab order, so opening lands on the first field or action. */}
          <DialogPrimitive.Close asChild>
            <Button variant="ghost" size="icon-sm" className="wlkr-dialog-close" aria-label={closeLabel}><X aria-hidden="true" /></Button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  </>
}
