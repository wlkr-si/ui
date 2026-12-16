"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type PopMenuAction = {
  id: string
  label: string
  shortcut?: string
  disabled?: boolean
  danger?: boolean
  onSelect?: () => void
}

export type PopMenuItem = PopMenuAction | { separator: true }

export type PopMenuProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "style"> & {
  /** Text on the trigger. */
  label: React.ReactNode
  items: PopMenuItem[]
  /** Which edge of the trigger the menu lines up with. */
  align?: "start" | "end"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Where the menu sits in its layout: margins, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Timing only Pop menu has. Its colours follow the app's shadcn names, with plain fallbacks so it works without a theme. */
const local = {
  step: "120ms",
  stagger: 35,
}

/** Each row wipes down from the top in three hard steps. */
const reveal = stylex.keyframes({
  "0%": { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  "100%": { opacity: 1, clipPath: "inset(0)" },
})

const styles = stylex.create({
  root: { position: "relative", display: "inline-block" },
  trigger: {
    display: "inline-flex",
    alignItems: "center",
    gap: ".6em",
    height: "2.25rem",
    paddingBlock: 0,
    paddingInline: ".8rem",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "var(--foreground, currentColor)",
    borderRadius: 0,
    backgroundColor: { default: "var(--background, #fff)", ":hover": "var(--foreground, currentColor)" },
    color: { default: "var(--foreground, currentColor)", ":hover": "var(--background, #fff)" },
    fontFamily: "inherit",
    fontStyle: "inherit",
    fontWeight: "inherit",
    fontSize: ".875rem",
    lineHeight: 1,
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": "2px" },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: null, ":focus-visible": "2px" },
  },
  triggerOpen: { backgroundColor: "var(--foreground, currentColor)", color: "var(--background, #fff)" },
  chevron: {
    flex: "none",
    width: "8px",
    height: "5px",
    fill: "currentColor",
    shapeRendering: "crispEdges",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.step,
    transitionTimingFunction: "steps(2, end)",
  },
  chevronOpen: { transform: "rotate(180deg)" },
  list: {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: 0,
    zIndex: 50,
    boxSizing: "border-box",
    minWidth: "12rem",
    maxWidth: "min(18rem, calc(100vw - 32px))",
    margin: 0,
    padding: "4px",
    listStyle: "none",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "var(--foreground, currentColor)",
    borderRadius: 0,
    backgroundColor: "var(--background, #fff)",
    color: "var(--foreground, currentColor)",
    boxShadow: "none",
  },
  listEnd: { left: "auto", right: 0 },
  /** Rows and rules step in one after another; reduced motion shows them at once. */
  row: {
    animationName: { default: reveal, [media.reducedMotion]: "none" },
    animationDuration: local.step,
    animationTimingFunction: "steps(3, end)",
    animationFillMode: "both",
  },
  delay: (delay: string) => ({ animationDelay: delay }),
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1.5rem",
    paddingBlock: ".45rem",
    /** shadcn's menu rows: 8px from the row's edge to its words (px-2). */
    paddingInline: ".5rem",
    borderRadius: 0,
    fontSize: ".875rem",
    lineHeight: 1.25,
    cursor: "pointer",
    userSelect: "none",
    outlineWidth: { default: null, ":focus-visible": "2px" },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: null, ":focus-visible": "2px" },
  },
  active: { backgroundColor: "var(--foreground, currentColor)", color: "var(--background, #fff)" },
  disabled: { color: "var(--muted-foreground, #6b6b6b)", cursor: "default" },
  danger: { color: "var(--destructive, #b42318)" },
  key: { fontFamily: "var(--font-mono, ui-monospace, monospace)", fontSize: ".75rem", color: "var(--muted-foreground, #6b6b6b)" },
  keyActive: { color: "inherit" },
  separator: { height: "1px", marginBlock: "4px", marginInline: 0, backgroundColor: "var(--border, currentColor)" },
})

const isAction = (item: PopMenuItem): item is PopMenuAction => !("separator" in item)

/** A square button that drops a flat, outlined menu. Rows step in from the top. */
export function PopMenu({ label, items, align = "start", open, defaultOpen = false, onOpenChange, className, xstyle, ...props }: PopMenuProps) {
  const uid = React.useId()
  const triggerId = `${uid}-trigger`
  const menuId = `${uid}-menu`
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const [activeIndex, setActive] = React.useState(-1)
  const isOpen = open ?? innerOpen
  const rootRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const itemRefs = React.useRef<(HTMLLIElement | null)[]>([])

  const enabled = items.flatMap((item, i) => (isAction(item) && !item.disabled ? [i] : []))

  const setOpen = React.useCallback((next: boolean) => {
    if (open === undefined) setInnerOpen(next)
    onOpenChange?.(next)
  }, [open, onOpenChange])

  const close = React.useCallback((returnFocus: boolean) => {
    setOpen(false)
    setActive(-1)
    if (returnFocus) triggerRef.current?.focus()
  }, [setOpen])

  React.useEffect(() => {
    if (isOpen && activeIndex >= 0) itemRefs.current[activeIndex]?.focus()
  }, [isOpen, activeIndex])

  React.useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) close(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [isOpen, close])

  const openAt = (index: number) => {
    setOpen(true)
    setActive(index)
  }

  const onTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
      event.preventDefault()
      openAt(enabled[0] ?? -1)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      openAt(enabled[enabled.length - 1] ?? -1)
    }
  }

  const select = (item: PopMenuAction) => {
    if (item.disabled) return
    item.onSelect?.()
    close(true)
  }

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const pos = enabled.indexOf(activeIndex)
    const move = (index: number | undefined) => {
      event.preventDefault()
      if (index !== undefined) setActive(index)
    }
    switch (event.key) {
      case "ArrowDown": return move(enabled[(pos + 1) % enabled.length])
      case "ArrowUp": return move(enabled[(pos - 1 + enabled.length) % enabled.length])
      case "Home": return move(enabled[0])
      case "End": return move(enabled[enabled.length - 1])
      case "Escape": event.preventDefault(); return close(true)
      case "Tab": triggerRef.current?.focus(); return close(false)
      case "Enter":
      case " ": {
        event.preventDefault()
        const item = items[activeIndex]
        if (item && isAction(item)) select(item)
        return
      }
    }
    if (event.key.length === 1 && /\S/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const char = event.key.toLowerCase()
      const order = [...enabled.slice(pos + 1), ...enabled.slice(0, pos + 1)]
      const hit = order.find(i => {
        const item = items[i]
        return isAction(item) && item.label.trim().toLowerCase().startsWith(char)
      })
      if (hit !== undefined) move(hit)
    }
  }

  let row = 0
  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...props} ref={rootRef} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        {...stylex.props(styles.trigger, isOpen && styles.triggerOpen)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => (isOpen ? close(true) : openAt(-1))}
        onKeyDown={onTriggerKeyDown}
      >
        <span>{label}</span>
        <svg {...stylex.props(styles.chevron, isOpen && styles.chevronOpen)} viewBox="0 0 8 5" aria-hidden="true">
          <rect x="0" y="0" width="2" height="1" /><rect x="6" y="0" width="2" height="1" />
          <rect x="1" y="1" width="2" height="1" /><rect x="5" y="1" width="2" height="1" />
          <rect x="2" y="2" width="4" height="1" /><rect x="3" y="3" width="2" height="2" />
        </svg>
      </button>
      {isOpen && (
        <ul id={menuId} role="menu" aria-labelledby={triggerId} {...stylex.props(styles.list, align === "end" && styles.listEnd)} onKeyDown={onMenuKeyDown}>
          {items.map((item, i) => {
            const delay = styles.delay(`${row++ * local.stagger}ms`)
            if (!isAction(item)) return <li key={`sep-${i}`} role="separator" {...stylex.props(styles.separator, styles.row, delay)} />
            const active = activeIndex === i
            return (
              <li
                key={item.id}
                ref={el => { itemRefs.current[i] = el }}
                role="menuitem"
                tabIndex={-1}
                {...stylex.props(styles.item, styles.row, delay, active && styles.active, item.disabled && styles.disabled, item.danger && !active && styles.danger)}
                aria-disabled={item.disabled || undefined}
                onPointerMove={() => { if (!item.disabled && !active) setActive(i) }}
                onClick={() => select(item)}
              >
                <span>{item.label}</span>
                {item.shortcut && <kbd {...stylex.props(styles.key, active && styles.keyActive)}>{item.shortcut}</kbd>}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
