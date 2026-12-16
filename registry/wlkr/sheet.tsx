"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { X } from "lucide-react"
import { Dialog as SheetPrimitive } from "radix-ui"
import { Button } from "@/registry/wlkr/button"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, media, radius, shadow, space, text, weight, z } from "./tokens.stylex"

export type SheetSide = "left" | "right" | "top" | "bottom"
export type SheetProps = Omit<React.ComponentProps<typeof SheetPrimitive.Content>, "title" | "asChild" | "forceMount" | "style"> & {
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
  /** Where the panel sits: its width beside the edge, and margins. Nothing that changes its look. */
  xstyle?: LayoutStyles
}

/** Closes the surrounding sheet. Wrap navigation links in it with `asChild`. */
export const SheetClose = SheetPrimitive.Close

/** Sizes only Sheet has. Everything else comes from the tokens. */
const local = {
  width: "320px",
  maxHeight: "85dvh",
  lineHeight: 1.5,
  /** Where a side sheet waits off screen, set per edge. */
  offset: "translate(var(--wlkr-sheet-x), var(--wlkr-sheet-y))",
}

/** A drawer slides in whole, takes a little longer to arrive than a menu, and leaves quicker than it came. Reduced motion keeps the fade and drops the slide. */
const slideIn = stylex.keyframes({ from: { transform: local.offset } })
const slideOut = stylex.keyframes({ to: { transform: local.offset } })
const fadeIn = stylex.keyframes({ from: { opacity: 0 } })
const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  // Radix sets data-state as the sheet opens and closes, and keeps it mounted until the closing animation ends.
  scrim: {
    position: "fixed",
    inset: 0,
    zIndex: z.modal,
    backgroundColor: color.surfaceScrim,
    animationName: {
      default: null,
      ":is([data-state=open])": fadeIn,
      ":is([data-state=closed])": fadeOut,
    },
    animationDuration: { default: null, ":is([data-state])": duration.base },
    animationTimingFunction: { default: null, ":is([data-state])": ease.out },
    animationFillMode: { default: null, ":is([data-state=closed])": "forwards" },
  },
  panel: {
    WebkitTapHighlightColor: "transparent",
    // App shells set their own drawer width through this.
    "--wlkr-sheet-width": local.width,
    "--wlkr-sheet-x": "0px",
    "--wlkr-sheet-y": "0px",
    boxSizing: "border-box",
    position: "fixed",
    zIndex: z.modal,
    display: "flex",
    flexDirection: "column",
    padding: space[1],
    borderWidth: 0,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    boxShadow: shadow.overlay,
    fontFamily: "inherit",
    textAlign: "start",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` },
    animationName: {
      default: null,
      ":is([data-state=open])": slideIn,
      ":is([data-state=closed])": slideOut,
      [media.reducedMotion]: { default: null, ":is([data-state=open])": fadeIn, ":is([data-state=closed])": fadeOut },
    },
    animationDuration: {
      default: null,
      ":is([data-state=open])": duration.slow,
      ":is([data-state=closed])": duration.base,
      [media.reducedMotion]: { default: null, ":is([data-state=open])": duration.base, ":is([data-state=closed])": duration.fast },
    },
    animationTimingFunction: { default: null, ":is([data-state])": ease.out },
    animationFillMode: { default: null, ":is([data-state=closed])": "forwards" },
  },
  /** Left and right sheets run the full height and keep clear of the notch and home bar. */
  inline: {
    top: 0,
    bottom: 0,
    width: `min(var(--wlkr-sheet-width), 100vw - ${space[12]})`,
    paddingTop: `calc(${space[1]} + env(safe-area-inset-top))`,
    paddingBottom: `calc(${space[1]} + env(safe-area-inset-bottom))`,
  },
  left: {
    "--wlkr-sheet-x": "-100%",
    left: 0,
    paddingLeft: `calc(${space[1]} + env(safe-area-inset-left))`,
    borderRightWidth: control.border,
    borderTopRightRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  right: {
    "--wlkr-sheet-x": "100%",
    right: 0,
    paddingRight: `calc(${space[1]} + env(safe-area-inset-right))`,
    borderLeftWidth: control.border,
    borderTopLeftRadius: radius.lg,
    borderBottomLeftRadius: radius.lg,
  },
  /** Top and bottom sheets run the full width and are as tall as their content, up to a limit. */
  block: { left: 0, right: 0, maxHeight: local.maxHeight },
  top: {
    "--wlkr-sheet-y": "-100%",
    top: 0,
    paddingTop: `calc(${space[1]} + env(safe-area-inset-top))`,
    borderBottomWidth: control.border,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
  },
  bottom: {
    "--wlkr-sheet-y": "100%",
    bottom: 0,
    paddingBottom: `calc(${space[1]} + env(safe-area-inset-bottom))`,
    borderTopWidth: control.border,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },

  header: {
    display: "grid",
    flex: "none",
    gap: space[1],
    minHeight: control.hSm,
    paddingTop: space[3],
    paddingBottom: space[3],
    paddingInlineStart: space[3],
    // Clear of the close button.
    paddingInlineEnd: `calc(${space[3]} + ${control.hSm} + ${space[2]})`,
  },
  title: {
    margin: 0,
    fontSize: text.lg,
    fontWeight: weight.semibold,
    lineHeight: control.hSm,
    overflowWrap: "anywhere",
  },
  /** Still announced, but takes no room. */
  titleHidden: {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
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
    flex: "1 1 auto",
    minHeight: 0,
    overflow: "auto",
    overscrollBehavior: "contain",
    // space-8 below the header, as shadcn's sheet: its header's padding (p-4) plus the panel's gap (gap-4).
    paddingTop: space[5],
    paddingBottom: space[3],
    paddingInline: space[3],
    fontSize: text.md,
    lineHeight: local.lineHeight,
    overflowWrap: "anywhere",
  },
  flush: { paddingTop: space["0_5"], paddingBottom: space[1], paddingInline: space["0_5"] },
  footer: {
    display: "flex",
    flex: "none",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: space[2],
    marginTop: "auto",
    padding: space[3],
    // space-8 below the body, as in shadcn's sheet.
    paddingTop: space[5],
  },
  close: {
    position: "absolute",
    top: `calc(${space[1]} + ${space[3]})`,
    insetInlineEnd: `calc(${space[1]} + ${space[3]})`,
    display: "flex",
    marginTop: "env(safe-area-inset-top)",
  },
  /** A bottom sheet's close button is nowhere near the notch. */
  closeBottom: { marginTop: 0 },
})

const sideStyle = {
  left: [styles.inline, styles.left],
  right: [styles.inline, styles.right],
  top: [styles.block, styles.top],
  bottom: [styles.block, styles.bottom],
} as const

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
  children, className, xstyle, onOpenAutoFocus, onCloseAutoFocus, onEscapeKeyDown, ...props
}: SheetProps) {
  const { theme, ref: originRef } = useOrigin()
  const returnTo = React.useRef<HTMLElement | null>(null)
  const scrim = stylex.props(styles.scrim)
  const panel = stylex.props(styles.panel, sideStyle[side], xstyle)
  return (
    <SheetPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <SheetPrimitive.Trigger asChild ref={originRef}>{trigger}</SheetPrimitive.Trigger>}
      <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay {...scrim} className={[scrim.className, theme].filter(Boolean).join(" ")} />
        <SheetPrimitive.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          {...props}
          {...panel}
          // wlkr-sheet carries no styles: tooltips, popovers and dialogs opened inside look for it to stack above the sheet.
          className={[panel.className, "wlkr-sheet", theme, className].filter(Boolean).join(" ")}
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
          <div {...stylex.props(styles.header)}>
            <SheetPrimitive.Title {...stylex.props(styles.title, hideTitle && styles.titleHidden)}>{title}</SheetPrimitive.Title>
            {description && <SheetPrimitive.Description {...stylex.props(styles.description)}>{description}</SheetPrimitive.Description>}
          </div>
          {children && <div {...stylex.props(styles.body, flush && styles.flush)}>{children}</div>}
          {footer && <div {...stylex.props(styles.footer)}>{footer}</div>}
          {/* Last in the tab order, so opening lands on the first link or field. */}
          <span {...stylex.props(styles.close, side === "bottom" && styles.closeBottom)}>
            <SheetPrimitive.Close asChild>
              <Button variant="ghost" size="icon-sm" aria-label={closeLabel}><X aria-hidden="true" /></Button>
            </SheetPrimitive.Close>
          </span>
        </SheetPrimitive.Content>
      </SheetPrimitive.Portal>
    </SheetPrimitive.Root>
  )
}
