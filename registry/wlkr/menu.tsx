"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ChevronDown } from "lucide-react"
import { Slot } from "radix-ui"
import { Button } from "@/registry/wlkr/button"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, media, press, radius, shadow, space, weight, z } from "./tokens.stylex"

export type MenuSize = "xs" | "sm" | "default" | "lg"
export type MenuItem =
  | { id: string; label: React.ReactNode; icon?: React.ReactNode; disabled?: boolean; onSelect?: () => void; type?: "item" }
  | { id: string; type: "separator" }

export type MenuProps = Omit<React.ComponentProps<"span">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  trigger?: React.ReactElement<{ id?: string }>
  items: readonly MenuItem[]
  size?: MenuSize
  align?: "start" | "end"
  label?: string
  /** Where the menu sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Sizes and effects only Menu has. Everything else comes from the tokens. */
const local = {
  width: "208px",
  maxWidth: "320px",
  listHeight: "min(384px, 60dvh)",
  scale: ".97",
  lineHeight: 1.25,
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    maxWidth: "100%",
  },
  popup: {
    // keepInView sets this on the element when the popup would run past an edge.
    "--wlkr-menu-shift": "0px",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    position: "absolute",
    // A closed popup takes no room, so one near an edge cannot make the page scroll sideways.
    display: "none",
    translate: "var(--wlkr-menu-shift) 0",
    insetInlineEnd: 0,
    top: `calc(100% + ${space["1_5"]})`,
    zIndex: z.overlay,
    width: "max-content",
    minWidth: `min(${local.width}, 100vw - ${space[8]})`,
    maxWidth: `min(${local.maxWidth}, 100vw - ${space[8]})`,
    maxHeight: local.listHeight,
    overflow: "auto",
    overscrollBehavior: "contain",
    padding: space[1],
    backgroundColor: color.surfaceOverlay,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.lg,
    boxShadow: shadow.overlay,
    opacity: 0,
    visibility: "hidden",
    pointerEvents: "none",
    // It grows out of the corner by its trigger, and closes quicker than it opens. Reduced motion keeps the fade and drops the movement.
    transform: { default: `translateY(calc(-1 * ${space["0_5"]})) scale(${local.scale})`, [media.reducedMotion]: "none" },
    transformOrigin: { default: "top right", ":dir(rtl)": "top left" },
    transitionProperty: "opacity, transform, visibility, display",
    transitionDuration: duration.fast,
    transitionTimingFunction: `${ease.out}, ${ease.out}, ${ease.out}, ease`,
    // eslint-disable-next-line @stylexjs/valid-styles -- lets display wait for the fade: valid CSS the rule's list does not cover
    transitionBehavior: "normal, normal, normal, allow-discrete",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  popupStart: {
    insetInlineStart: 0,
    insetInlineEnd: "auto",
    transformOrigin: { default: "top left", ":dir(rtl)": "top right" },
  },
  popupOpen: {
    display: "block",
    opacity: { default: 1, "@starting-style": 0 },
    visibility: "visible",
    transform: {
      default: "none",
      "@starting-style": { default: `translateY(calc(-1 * ${space["0_5"]})) scale(${local.scale})`, [media.reducedMotion]: "none" },
    },
    pointerEvents: "auto",
    // Make items focusable immediately while opacity and position animate in.
    transitionProperty: "opacity, transform",
    transitionDuration: duration.base,
  },

  item: {
    touchAction: "manipulation",
    userSelect: "none",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    width: "100%",
    paddingBlock: space["0_5"],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    // The active row wakes the same way in every floating list: a wash, and its words go to full ink.
    backgroundColor: { default: "transparent", ":focus": color.fillHover },
    color: { default: color.contentSecondary, ":focus": color.contentPrimary },
    outlineWidth: { default: null, ":focus": "medium" },
    outlineStyle: { default: null, ":focus": "none" },
    outlineColor: { default: null, ":focus": "currentColor" },
    fontFamily: "inherit",
    fontWeight: weight.medium,
    lineHeight: local.lineHeight,
    textAlign: "start",
    overflowWrap: "anywhere",
    cursor: "pointer",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  itemXs: { gap: control.gapXs, minHeight: control.hXs, paddingInline: control.pxXs, fontSize: control.textXs },
  itemSm: { gap: control.gapSm, minHeight: control.hSm, paddingInline: control.pxSm, fontSize: control.textSm },
  itemMd: { gap: control.gapMd, minHeight: control.hMd, paddingInline: control.pxMd, fontSize: control.textMd },
  itemLg: { gap: control.gapLg, minHeight: control.hLg, paddingInline: control.pxLg, fontSize: control.textLg },
  itemLive: {
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
  },
  /** The pointer lights a row only while no row has focus, so two rows never light at once. */
  itemHover: {
    backgroundColor: { default: "transparent", ":focus": color.fillHover, [media.hover]: { default: "transparent", ":focus": color.fillHover, ":hover": color.fillHover } },
    color: { default: color.contentSecondary, ":focus": color.contentPrimary, [media.hover]: { default: color.contentSecondary, ":focus": color.contentPrimary, ":hover": color.contentPrimary } },
  },
  itemDisabled: { opacity: faded.opacity, cursor: "default" },
  icon: { display: "inline-flex", flex: "none" },
  iconXs: { "--wlkr-icon-size": control.iconXs },
  iconSm: { "--wlkr-icon-size": control.iconSm },
  iconMd: { "--wlkr-icon-size": control.iconMd },
  iconLg: { "--wlkr-icon-size": control.iconLg },
  /** A separator is a pause, not a line. */
  separator: { display: "block", blockSize: space[2] },
})

const sizeStyle = {
  xs: { item: styles.itemXs, icon: styles.iconXs },
  sm: { item: styles.itemSm, icon: styles.iconSm },
  default: { item: styles.itemMd, icon: styles.iconMd },
  lg: { item: styles.itemLg, icon: styles.iconLg },
} as const

function menuItems(popup: HTMLSpanElement | null) {
  return Array.from(popup?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])
}

/** Slides an open popup back inside the window when its alignment would push it past an edge. */
function keepInView(popup: HTMLSpanElement | null) {
  if (!popup) return
  popup.style.removeProperty("--wlkr-menu-shift")
  const { left, right } = popup.getBoundingClientRect()
  const margin = parseFloat(getComputedStyle(popup).paddingLeft) * 2
  const limit = document.documentElement.clientWidth - margin
  const shift = left < margin ? margin - left : Math.min(0, limit - right)
  if (shift) popup.style.setProperty("--wlkr-menu-shift", `${shift}px`)
}

function focusMenuEdge(popup: HTMLSpanElement | null, edge: "first" | "last") {
  const rows = menuItems(popup)
  const target = edge === "first" ? rows[0] : rows.at(-1)
  const focusTarget = target ?? popup
  focusTarget?.focus()
}

export function Menu({ trigger, items, size = "default", align = "end", label, className, xstyle, ref, ...props }: MenuProps) {
  const id = React.useId()
  const triggerId = trigger?.props?.id ?? `${id}-trigger`
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLSpanElement>(null)
  const triggerRef = React.useRef<HTMLElement>(null)
  const popup = React.useRef<HTMLSpanElement>(null)
  const openAt = React.useRef<"first" | "last">("first")
  const search = React.useRef({ text: "", time: 0 })
  const [rowFocused, setRowFocused] = React.useState(false)

  React.useLayoutEffect(() => {
    if (!open) return
    keepInView(popup.current)
    focusMenuEdge(popup.current, openAt.current)
  }, [open])

  React.useEffect(() => {
    if (!open) return
    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", dismissOutside)
    document.addEventListener("focusin", dismissOutside)
    return () => {
      document.removeEventListener("pointerdown", dismissOutside)
      document.removeEventListener("focusin", dismissOutside)
    }
  }, [open])

  function show(at: "first" | "last") {
    openAt.current = at
    search.current = { text: "", time: 0 }
    setOpen(true)
  }

  function close() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleTriggerKey(event: React.KeyboardEvent) {
    if (event.defaultPrevented || event.currentTarget.getAttribute("aria-disabled") === "true") return
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      const at = event.key === "ArrowUp" ? "last" : "first"
      if (open) focusMenuEdge(popup.current, at)
      else show(at)
    } else if (event.key === "Escape" && open) {
      event.preventDefault()
      event.stopPropagation()
      close()
    }
  }

  function handleMenuKey(event: React.KeyboardEvent<HTMLSpanElement>) {
    if (event.key === "Escape") {
      event.preventDefault()
      event.stopPropagation()
      close()
      return
    }
    if (event.key === "Tab") {
      close()
      return
    }

    const rows = menuItems(popup.current)
    if (!rows.length) return

    const index = rows.findIndex(row => row === document.activeElement)
    let next: HTMLButtonElement | undefined
    if (event.key === "ArrowDown") {
      next = rows[(index + 1) % rows.length]
    } else if (event.key === "ArrowUp") {
      next = index < 0 ? rows.at(-1) : rows[(index - 1 + rows.length) % rows.length]
    } else if (event.key === "Home") {
      next = rows[0]
    } else if (event.key === "End") {
      next = rows.at(-1)
    } else if (event.key !== " " && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.nativeEvent.isComposing) {
      const now = Date.now()
      const prior = now - search.current.time < 700 ? search.current.text : ""
      const typed = prior + event.key.toLocaleLowerCase()
      search.current = { text: typed, time: now }
      const term = [...typed].every(char => char === typed[0]) ? typed[0] : typed
      const ordered = [...rows.slice(index + 1), ...rows.slice(0, index + 1)]
      next = ordered.find(row => row.querySelector("[data-label]")?.textContent?.trim().toLocaleLowerCase().startsWith(term))
    }
    if (next) {
      event.preventDefault()
      next.focus()
    }
  }

  const sized = sizeStyle[size]
  const sx = stylex.props(styles.root, xstyle)
  return (
    <span
      {...props}
      ref={node => {
        root.current = node
        if (typeof ref === "function") return ref(node)
        if (ref) ref.current = node
      }}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
    >
      <Slot.Root
        ref={triggerRef}
        id={triggerId}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-popup`}
        onClick={event => {
          if (event.defaultPrevented || event.currentTarget.getAttribute("aria-disabled") === "true") return
          if (open) close()
          else show("first")
        }}
        onKeyDown={handleTriggerKey}
      >
        {trigger ?? <Button variant="secondary" size={size}>Actions<ChevronDown aria-hidden="true" /></Button>}
      </Slot.Root>
      <span
        ref={popup}
        id={`${id}-popup`}
        role="menu"
        aria-label={label}
        aria-labelledby={label ? undefined : triggerId}
        {...stylex.props(styles.popup, align === "start" && styles.popupStart, open && styles.popupOpen)}
        inert={!open}
        tabIndex={-1}
        onKeyDown={handleMenuKey}
        onFocus={event => setRowFocused(event.target !== event.currentTarget)}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget) || event.relatedTarget === event.currentTarget) setRowFocused(false)
        }}
      >
        {items.map(item => item.type === "separator"
          ? <span key={item.id} role="separator" {...stylex.props(styles.separator)} />
          : <button
              key={item.id}
              type="button"
              role="menuitem"
              tabIndex={-1}
              aria-disabled={item.disabled || undefined}
              {...stylex.props(
                styles.item,
                sized.item,
                item.disabled ? styles.itemDisabled : styles.itemLive,
                !item.disabled && !rowFocused && styles.itemHover,
              )}
              onPointerMove={event => {
                if (!item.disabled && event.pointerType === "mouse") event.currentTarget.focus({ preventScroll: true })
              }}
              onClick={() => {
                if (item.disabled) return
                close()
                item.onSelect?.()
              }}
            >
              {item.icon && <span {...stylex.props(styles.icon, sized.icon)} data-wlkr-icons="" aria-hidden="true">{item.icon}</span>}
              <span data-label="">{item.label}</span>
            </button>)}
      </span>
    </span>
  )
}
