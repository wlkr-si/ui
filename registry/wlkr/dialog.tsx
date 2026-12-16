"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { X } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Button } from "@/registry/wlkr/button"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, media, radius, shadow, space, text, weight, z } from "./tokens.stylex"

export type DialogSize = "sm" | "default" | "lg"
export type DialogProps = Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "title" | "asChild" | "forceMount" | "style"> & {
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
  /** Where the panel sits: margins and width. Nothing that changes its look. */
  xstyle?: LayoutStyles
}

/** Closes the surrounding dialog. */
export const DialogClose = DialogPrimitive.Close

/** Sizes and effects only Dialog has. Everything else comes from the tokens. */
const local = {
  widthSm: "360px",
  width: "480px",
  widthLg: "640px",
  enterScale: ".98",
  titleTracking: "-.01em",
  lineHeight: 1.5,
}

/** It rises a little as it fades in, and sinks back as it leaves. Reduced motion shows and hides it at once. */
const enter = stylex.keyframes({ from: { opacity: 0, transform: `translateY(${space[2]}) scale(${local.enterScale})` } })
const leave = stylex.keyframes({ to: { opacity: 0, transform: `translateY(${space[2]}) scale(${local.enterScale})` } })
const fadeIn = stylex.keyframes({ from: { opacity: 0 } })
const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  // Radix sets data-state as the dialog opens and closes, and keeps it mounted until the closing animation ends.
  scrim: {
    position: "fixed",
    inset: 0,
    zIndex: z.overlay,
    backgroundColor: color.surfaceScrim,
    animationName: {
      default: null,
      ":is([data-state=open])": fadeIn,
      ":is([data-state=closed])": fadeOut,
      [media.reducedMotion]: { default: null, ":is([data-state=open])": "none", ":is([data-state=closed])": "none" },
    },
    animationDuration: { default: null, ":is([data-state])": duration.base },
    animationTimingFunction: { default: null, ":is([data-state])": ease.out },
    animationFillMode: { default: null, ":is([data-state=closed])": "forwards" },
  },
  panel: {
    boxSizing: "border-box",
    position: "fixed",
    inset: 0,
    zIndex: z.overlay,
    display: "flex",
    flexDirection: "column",
    width: `min(${local.width}, 100vw - ${space[8]})`,
    height: "fit-content",
    maxHeight: `calc(100dvh - ${space[8]})`,
    margin: "auto",
    padding: space[1],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    boxShadow: shadow.overlay,
    fontFamily: "inherit",
    textAlign: "start",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    animationName: {
      default: null,
      ":is([data-state=open])": enter,
      ":is([data-state=closed])": leave,
      [media.reducedMotion]: { default: null, ":is([data-state=open])": "none", ":is([data-state=closed])": "none" },
    },
    animationDuration: { default: null, ":is([data-state])": duration.base },
    animationTimingFunction: { default: null, ":is([data-state])": ease.out },
    animationFillMode: { default: null, ":is([data-state=closed])": "forwards" },
  },
  sm: { width: `min(${local.widthSm}, 100vw - ${space[8]})` },
  lg: { width: `min(${local.widthLg}, 100vw - ${space[8]})` },
  /** Opened from inside a sheet, it stacks above the sheet. */
  inSheet: { zIndex: z.modal },

  header: {
    display: "grid",
    flex: "none",
    gap: space[1],
    // With the panel's own padding, text sits space-4 from the edge, as in shadcn's dialog (p-4).
    paddingTop: space[3],
    paddingBottom: space[2],
    paddingInlineStart: space[3],
    // Clear of the close button.
    paddingInlineEnd: `calc(${space[3]} + ${control.hSm} + ${space[2]})`,
  },
  title: {
    margin: 0,
    fontSize: text.xl,
    fontWeight: weight.semibold,
    lineHeight: control.hSm,
    letterSpacing: local.titleTracking,
    overflowWrap: "anywhere",
  },
  description: {
    margin: 0,
    color: color.contentSecondary,
    fontSize: text.md,
    lineHeight: local.lineHeight,
    overflowWrap: "anywhere",
  },
  body: {
    boxSizing: "border-box",
    minHeight: 0,
    overflow: "auto",
    overscrollBehavior: "contain",
    paddingTop: space[2],
    paddingBottom: space[2],
    paddingInline: space[3],
    fontSize: text.md,
    lineHeight: local.lineHeight,
    overflowWrap: "anywhere",
  },
  footer: {
    display: "flex",
    flex: "none",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: space[2],
    paddingTop: space[2],
    paddingBottom: space[2],
    paddingInline: space[3],
  },
  /** The last section before the close button gets the room at the bottom. */
  last: { paddingBottom: space[3] },
  close: {
    position: "absolute",
    top: `calc(${space[1]} + ${space[3]})`,
    insetInlineEnd: `calc(${space[1]} + ${space[3]})`,
    display: "flex",
  },
})

const sizeStyle = { sm: styles.sm, default: null, lg: styles.lg } as const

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
  children, className, xstyle, onOpenAutoFocus, onCloseAutoFocus, onEscapeKeyDown, ...props
}: DialogProps) {
  const { theme, inSheet, ref: originRef } = useOrigin()
  const returnTo = React.useRef<HTMLElement | null>(null)
  const last = footer ? "footer" : children ? "body" : "header"
  const scrim = stylex.props(styles.scrim, inSheet && styles.inSheet)
  const panel = stylex.props(styles.panel, sizeStyle[size], inSheet && styles.inSheet, xstyle)
  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <DialogPrimitive.Trigger asChild ref={originRef}>{trigger}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay {...scrim} className={[scrim.className, theme].filter(Boolean).join(" ")} />
        <DialogPrimitive.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          {...props}
          {...panel}
          className={[panel.className, theme, className].filter(Boolean).join(" ")}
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
          <div {...stylex.props(styles.header, last === "header" && styles.last)}>
            <DialogPrimitive.Title {...stylex.props(styles.title)}>{title}</DialogPrimitive.Title>
            {description && <DialogPrimitive.Description {...stylex.props(styles.description)}>{description}</DialogPrimitive.Description>}
          </div>
          {children && <div {...stylex.props(styles.body, last === "body" && styles.last)}>{children}</div>}
          {footer && <div {...stylex.props(styles.footer, styles.last)}>{footer}</div>}
          {/* Last in the tab order, so opening lands on the first field or action. */}
          <span {...stylex.props(styles.close)}>
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon-sm" aria-label={closeLabel}><X aria-hidden="true" /></Button>
            </DialogPrimitive.Close>
          </span>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
