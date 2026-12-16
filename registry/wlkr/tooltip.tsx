"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import * as stylex from "@stylexjs/stylex"
import { color, control, duration, ease, media, radius, shadow, space, text, weight, z } from "./tokens.stylex"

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

/** Effects only Tooltip has. Radix measures the origin at run time, next to the trigger. */
const local = {
  maxWidth: "240px",
  scale: ".97",
  lineHeight: 1.4,
  origin: "var(--radix-tooltip-content-transform-origin)",
  nudge: "var(--wlkr-tooltip-x), var(--wlkr-tooltip-y)",
}

/** It eases in a little way out of its trigger. Reduced motion keeps the fade and drops the movement. */
const enter = stylex.keyframes({ from: { opacity: 0, transform: `translate(${local.nudge}) scale(${local.scale})` } })
const leave = stylex.keyframes({ to: { opacity: 0, transform: `translate(${local.nudge}) scale(${local.scale})` } })
const fadeIn = stylex.keyframes({ from: { opacity: 0 } })
const fadeOut = stylex.keyframes({ to: { opacity: 0 } })

const styles = stylex.create({
  content: {
    boxSizing: "border-box",
    zIndex: z.overlay,
    display: "flex",
    alignItems: "center",
    minHeight: control.hSm,
    maxWidth: `min(${local.maxWidth}, 100vw - ${space[4]})`,
    padding: space[1],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    backgroundColor: color.surfaceOverlay,
    color: color.contentPrimary,
    boxShadow: shadow.overlay,
    fontFamily: "inherit",
    fontSize: text.xs,
    fontWeight: weight.medium,
    lineHeight: local.lineHeight,
    overflowWrap: "anywhere",
    transformOrigin: local.origin,
    // Radix sets data-side after it flips the panel for room, so the side is read from the attribute, not the prop.
    "--wlkr-tooltip-x": { default: "0px", ":is([data-side=right])": `calc(-1 * ${space["0_5"]})`, ":is([data-side=left])": space["0_5"] },
    "--wlkr-tooltip-y": { default: "0px", ":is([data-side=bottom])": `calc(-1 * ${space["0_5"]})`, ":is([data-side=top])": space["0_5"] },
    // Only the first tooltip eases in; moving along a toolbar shows the next one at once (instant-open). Closing is quicker still.
    animationName: {
      default: null,
      ":is([data-state=delayed-open])": enter,
      ":is([data-state=closed])": leave,
      [media.reducedMotion]: { default: null, ":is([data-state=delayed-open])": fadeIn, ":is([data-state=closed])": fadeOut },
    },
    animationDuration: { default: null, ":is([data-state=delayed-open])": duration.fast, ":is([data-state=closed])": duration.instant },
    animationTimingFunction: { default: null, ":is([data-state=delayed-open])": ease.out, ":is([data-state=closed])": ease.out },
    animationFillMode: { default: null, ":is([data-state=closed])": "forwards" },
  },
  inSheet: { zIndex: z.modal },
  // With the panel's padding the text sits space-3 from each side, as shadcn's tooltip (px-3).
  label: { paddingBlock: 0, paddingInline: space[2] },
})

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
  const content = stylex.props(styles.content, inSheet && styles.inSheet)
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
      <TooltipPrimitive.Content {...content} className={theme ? `${content.className ?? ""} ${theme}` : content.className} side={side} align={align} sideOffset={6} collisionPadding={8}>
        <span {...stylex.props(styles.label)}>{label}</span>
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  </TooltipPrimitive.Root>

  return provided ? tooltip : <TooltipProvider delay={delay}>{tooltip}</TooltipProvider>
}
