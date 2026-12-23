"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { X } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, layout, media, press, radius, space, weight, z } from "./tokens.stylex"

export type TabsSize = "xs" | "sm" | "default" | "lg"

export type TabItem = {
  value: string
  label: string
  icon?: React.ReactNode
  panel: React.ReactNode
  disabled?: boolean
  closable?: boolean
}

type TabsName = { "aria-label": string } | { "aria-labelledby": string }
export type TabsProps = Omit<React.ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "style"> & TabsName & {
  items: readonly TabItem[]
  size?: TabsSize
  variant?: "default" | "views"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onClose?: (value: string) => void
  end?: React.ReactNode
  flush?: boolean
  xstyle?: LayoutStyles
}

export type TabsEndLabelProps = Omit<React.ComponentProps<"span">, "style"> & {
  xstyle?: LayoutStyles
}

type Fade = "left" | "right" | "both"

const narrowShell = "@container wlkr-app-shell (max-width: 1023px)"

const styles = stylex.create({
  root: { display: "grid", minInlineSize: 0, color: color.contentPrimary, fontFamily: "inherit" },
  bar: { display: "flex", alignItems: "center", minInlineSize: 0 },
  measured: { containerName: "wlkr-tabs-bar", containerType: "inline-size" },
  flushBar: {
    boxSizing: "border-box",
    position: "sticky",
    top: 0,
    zIndex: z.raised,
    minHeight: layout.headerH,
    paddingInline: { default: space[5], [narrowShell]: space[3] },
    backgroundColor: color.surfacePage,
  },
  end: { display: "flex", flex: "none", alignItems: "center", gap: space[2], paddingInlineStart: space[2], paddingInlineEnd: `calc(${focus.width} + ${focus.offset})` },

  list: {
    boxSizing: "border-box",
    display: "flex",
    flex: "1 1 0",
    minInlineSize: 0,
    alignItems: "center",
    gap: space[1],
    overflowX: "auto",
    overscrollBehaviorInline: "contain",
    padding: `calc(${focus.width} + ${focus.offset})`,
    scrollPaddingInline: space[8],
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  viewStrip: {
    display: "block",
    position: "relative",
    outlineWidth: { default: null, ':has(> [role="tablist"]:focus-visible)': focus.width },
    outlineStyle: { default: null, ':has(> [role="tablist"]:focus-visible)': "solid" },
    outlineColor: { default: null, ':has(> [role="tablist"]:focus-visible)': color.focusRing },
    outlineOffset: { default: null, ':has(> [role="tablist"]:focus-visible)': focus.offset },
  },
  viewList: { display: "flex", alignItems: "center", gap: space[1], outline: "none" },
  viewScrollEnd: {
    "::after": {
      content: "''",
      flex: "none",
      inlineSize: `calc(${focus.width} + ${focus.offset})`,
      blockSize: control.border,
      marginInlineStart: `calc(-1 * ${space[1]})`,
      marginInlineEnd: `calc(-1 * (${focus.width} + ${focus.offset}))`,
      pointerEvents: "none",
    },
  },
  fadeLeft: {
    maskImage: `linear-gradient(to right, transparent, currentColor ${space[8]}, currentColor calc(100% - ${space[8]}), currentColor), linear-gradient(currentColor, currentColor)`,
    maskPosition: "0 0, 0 100%",
    maskSize: `100% 100%, 100% ${control.border}`,
    maskRepeat: "no-repeat",
  },
  fadeRight: {
    maskImage: `linear-gradient(to right, currentColor, currentColor ${space[8]}, currentColor calc(100% - ${space[8]}), transparent), linear-gradient(currentColor, currentColor)`,
    maskPosition: "0 0, 0 100%",
    maskSize: `100% 100%, 100% ${control.border}`,
    maskRepeat: "no-repeat",
  },
  fadeBoth: {
    maskImage: `linear-gradient(to right, transparent, currentColor ${space[8]}, currentColor calc(100% - ${space[8]}), transparent), linear-gradient(currentColor, currentColor)`,
    maskPosition: "0 0, 0 100%",
    maskSize: `100% 100%, 100% ${control.border}`,
    maskRepeat: "no-repeat",
  },

  item: { display: "flex", flex: "none", alignItems: "center", borderRadius: radius.md, maxInlineSize: `calc(100% - 2 * ${space[8]})` },
  itemXs: { borderRadius: radius.sm },
  view: { backgroundColor: color.surfaceRaised },
  viewSelected: { backgroundColor: color.fillActive },

  control: {
    boxSizing: "border-box",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: "center",
    gap: control.gapMd,
    blockSize: control.hMd,
    paddingBlock: 0,
    paddingInline: control.pxMd,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.md,
    backgroundColor: "transparent",
    color: color.contentSecondary,
    fontFamily: "inherit",
    fontSize: control.textMd,
    fontWeight: weight.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    cursor: "pointer",
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
    transitionProperty: { default: "background-color, color, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    zIndex: { default: null, ":focus-visible": z.raised },
  },
  xs: { gap: control.gapXs, blockSize: control.hXs, paddingInline: control.pxXs, fontSize: control.textXs, borderRadius: radius.sm },
  sm: { gap: control.gapSm, blockSize: control.hSm, paddingInline: control.pxSm, fontSize: control.textSm },
  lg: { gap: control.gapLg, blockSize: control.hLg, paddingInline: control.pxLg, fontSize: control.textLg },
  hover: {
    backgroundColor: { default: "transparent", [media.hover]: { default: "transparent", ":hover": color.fillHover } },
    color: { default: color.contentSecondary, [media.hover]: { default: color.contentSecondary, ":hover": color.contentPrimary } },
  },
  press: { transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } } },
  blocked: { cursor: "default", opacity: faded.opacity },

  trigger: { position: "relative", minInlineSize: 0 },
  selected: { color: color.contentPrimary },
  closable: { flex: "0 1 auto", paddingInlineEnd: space[2], marginInlineEnd: `calc(${control.hXs} + ${space[1]})` },
  underline: {
    "::after": {
      content: "''",
      position: "absolute",
      insetInline: control.pxMd,
      insetBlockEnd: 0,
      blockSize: `calc(${control.border} * 2)`,
      backgroundColor: color.actionPrimary,
    },
  },
  underlineXs: { "::after": { insetInline: control.pxXs } },
  underlineSm: { "::after": { insetInline: control.pxSm } },
  underlineLg: { "::after": { insetInline: control.pxLg } },
  label: { minInlineSize: 0, maxInlineSize: `calc(${space[20]} * 2.5)`, overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1.4 },
  icon: { "--wlkr-icon-size": control.iconMd, display: "block", flex: "none", inlineSize: control.iconMd, blockSize: control.iconMd },
  iconXs: { "--wlkr-icon-size": control.iconXs, inlineSize: control.iconXs, blockSize: control.iconXs },
  iconSm: { "--wlkr-icon-size": control.iconSm, inlineSize: control.iconSm, blockSize: control.iconSm },
  iconLg: { "--wlkr-icon-size": control.iconLg, inlineSize: control.iconLg, blockSize: control.iconLg },

  close: {
    blockSize: control.hXs,
    inlineSize: control.hXs,
    paddingBlock: 0,
    paddingInline: 0,
    position: "absolute",
    insetBlockStart: "50%",
    insetInlineStart: `calc(var(--wlkr-tab-close-edge) - ${control.hXs} - ${space[1]})`,
    translate: "0 -50%",
    visibility: "hidden",
  },
  closeIcon: { display: "block", flex: "none", inlineSize: control.iconXs, blockSize: control.iconXs },

  panel: {
    minInlineSize: 0,
    marginBlockStart: { default: space[2], ":empty": 0 },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  flushPanel: { marginBlockStart: 0, outlineOffset: { default: null, ":focus-visible": `calc(-1 * ${focus.width})` } },
  hidden: { display: "none" },

  endLabel: {
    position: { default: null, "@container wlkr-tabs-bar (max-width: 520px)": "absolute" },
    width: { default: null, "@container wlkr-tabs-bar (max-width: 520px)": "1px" },
    height: { default: null, "@container wlkr-tabs-bar (max-width: 520px)": "1px" },
    overflow: { default: null, "@container wlkr-tabs-bar (max-width: 520px)": "hidden" },
    clipPath: { default: null, "@container wlkr-tabs-bar (max-width: 520px)": "inset(50%)" },
    whiteSpace: { default: null, "@container wlkr-tabs-bar (max-width: 520px)": "nowrap" },
  },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: null, lg: styles.lg } as const
const iconStyle = { xs: styles.iconXs, sm: styles.iconSm, default: null, lg: styles.iconLg } as const
const underlineStyle = { xs: styles.underlineXs, sm: styles.underlineSm, default: null, lg: styles.underlineLg } as const
const fadeStyle = { left: styles.fadeLeft, right: styles.fadeRight, both: styles.fadeBoth } as const

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

function revealTab(list: HTMLDivElement, tab: HTMLButtonElement) {
  const item = (tab.parentElement ?? tab).getBoundingClientRect()
  const strip = list.getBoundingClientRect()
  const inset = parseFloat(getComputedStyle(list).scrollPaddingInlineStart)
  const left = item.left - strip.left - inset
  const right = item.right - strip.right + inset
  if (left < 0) list.scrollBy({ left })
  else if (right > 0) list.scrollBy({ left: Math.min(right, left) })
}

function hiddenSides(strip: HTMLDivElement, list: HTMLDivElement): Fade | null {
  const bounds = strip.getBoundingClientRect()
  const tabs = Array.from(list.children, tab => tab.getBoundingClientRect())
  const left = tabs.some(tab => tab.left < bounds.left - 1)
  const right = tabs.some(tab => tab.right > bounds.right + 1)
  return left ? right ? "both" : "left" : right ? "right" : null
}

export function TabsEndLabel({ className, xstyle, ...props }: TabsEndLabelProps) {
  return <span {...props} {...withClass(stylex.props(styles.endLabel, xstyle), className)} />
}

export function Tabs({
  items, size = "default", variant = "default", value, defaultValue, onValueChange, onClose, end, flush = false,
  "aria-label": label, "aria-labelledby": labelledBy, className, xstyle, ...props
}: TabsProps) {
  const id = React.useId()
  const [localValue, setLocalValue] = React.useState(defaultValue)
  const [fade, setFade] = React.useState<Fade | null>(null)
  const scroll = React.useRef<HTMLDivElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const triggers = React.useRef(new Map<string, HTMLButtonElement>())
  const closeButtons = React.useRef(new Map<string, HTMLButtonElement>())
  const enabled = items.filter(item => !item.disabled)
  const selected = enabled.find(item => item.value === (value ?? localValue))?.value ?? enabled[0]?.value
  const views = variant === "views"

  React.useLayoutEffect(() => {
    const tab = selected === undefined ? undefined : triggers.current.get(selected)
    const strip = scroll.current ?? list.current
    if (strip && tab) revealTab(strip, tab)
  }, [selected])

  React.useLayoutEffect(() => {
    const tabs = list.current
    const strip = scroll.current ?? tabs
    if (!strip || !tabs) return
    const update = () => {
      if (closeButtons.current.size) {
        const bounds = strip.getBoundingClientRect()
        const rtl = getComputedStyle(strip).direction === "rtl"
        const scrollLeft = strip.scrollLeft
        const positions = items.flatMap((item, index) => {
          const button = closeButtons.current.get(item.value)
          if (!button) return []
          const tab = tabs.children[index].getBoundingClientRect()
          const edge = rtl ? bounds.right - tab.left - scrollLeft : tab.right - bounds.left + scrollLeft
          return [{ button, edge }]
        })
        for (const { button, edge } of positions) {
          button.style.setProperty("--wlkr-tab-close-edge", `${edge}px`)
          button.style.visibility = "visible"
        }
      }
      setFade(hiddenSides(strip, tabs))
    }
    const observer = new ResizeObserver(update)
    for (const element of [strip, ...tabs.children]) observer.observe(element)
    update()
    return () => observer.disconnect()
  }, [items, size, variant, onClose])

  function select(next: string) {
    if (value === undefined) setLocalValue(next)
    if (next !== selected) onValueChange?.(next)
  }

  function focusTab(next: string | undefined) {
    const tab = next === undefined ? list.current : triggers.current.get(next)
    tab?.focus({ preventScroll: true })
  }

  function close(item: TabItem) {
    if (!views || !item.closable || !onClose) return
    if (item.value === selected) {
      const index = items.indexOf(item)
      const next = items.slice(index + 1).find(tab => !tab.disabled)
        ?? items.slice(0, index).findLast(tab => !tab.disabled)
      focusTab(next?.value)
      if (next) select(next.value)
    } else {
      focusTab(selected)
    }
    onClose(item.value)
  }

  function handleKey(event: React.KeyboardEvent<HTMLButtonElement>, item: TabItem) {
    if (event.key === "Delete" && views && item.closable && onClose) {
      event.preventDefault()
      close(item)
      return
    }

    const index = enabled.indexOf(item)
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    let next: TabItem | undefined
    switch (event.key) {
      case "Home": next = enabled[0]; break
      case "End": next = enabled.at(-1); break
      case "ArrowLeft":
      case "ArrowRight": {
        const step = (event.key === "ArrowRight") !== rtl ? 1 : -1
        next = enabled[(index + step + enabled.length) % enabled.length]
        break
      }
    }
    if (next) {
      event.preventDefault()
      select(next.value)
      focusTab(next.value)
    }
  }

  const tablistProps = {
    ref: list,
    role: "tablist",
    "aria-label": label,
    "aria-labelledby": labelledBy,
    tabIndex: -1,
  }
  const stripProps = {
    ...stylex.props(styles.list, fade && fadeStyle[fade], views && styles.viewStrip),
    "data-fade-left": fade === "left" || fade === "both" ? "" : undefined,
    "data-fade-right": fade === "right" || fade === "both" ? "" : undefined,
    onScroll: (event: React.UIEvent<HTMLDivElement>) => {
      if (list.current) setFade(hiddenSides(event.currentTarget, list.current))
    },
  }
  const tabs = items.map((item, index) => {
    const isSelected = item.value === selected
    const closable = views && item.closable && onClose
    return <div key={item.value} {...stylex.props(
      styles.item, size === "xs" && styles.itemXs,
      views && styles.view, views && isSelected && styles.viewSelected,
    )} role="presentation">
      <button
        ref={node => {
          if (node) triggers.current.set(item.value, node)
          else triggers.current.delete(item.value)
        }}
        type="button"
        role="tab"
        id={`${id}-tab-${index}`}
        aria-selected={isSelected}
        aria-controls={`${id}-panel-${index}`}
        aria-keyshortcuts={closable && !item.disabled ? "Delete" : undefined}
        {...stylex.props(
          styles.control, sizeStyle[size], !item.disabled && [styles.hover, styles.press],
          styles.trigger,
          isSelected && styles.selected,
          !views && isSelected && [styles.underline, underlineStyle[size]],
          closable && styles.closable,
          item.disabled && styles.blocked,
        )}
        title={item.label}
        disabled={item.disabled}
        tabIndex={isSelected ? 0 : -1}
        onClick={() => select(item.value)}
        onFocus={event => {
          const strip = scroll.current ?? list.current
          if (strip) revealTab(strip, event.currentTarget)
        }}
        onKeyDown={event => handleKey(event, item)}
      >
        {item.icon && <span {...stylex.props(styles.icon, iconStyle[size])} data-wlkr-icons="" aria-hidden="true">{item.icon}</span>}
        <span {...stylex.props(styles.label)}>{item.label}</span>
      </button>
    </div>
  })

  return <div {...props} {...withClass(stylex.props(styles.root, xstyle), className)} data-size={size} data-variant={variant}>
    <div {...stylex.props(styles.bar, end != null && styles.measured, flush && styles.flushBar)}>
      {views ? <div {...stripProps} ref={scroll} tabIndex={-1}>
        <div {...tablistProps} {...stylex.props(styles.viewList, items.length > 0 && styles.viewScrollEnd)}>{tabs}</div>
        {onClose && items.map(item => item.closable && <button
          key={item.value}
          ref={node => {
            if (node) closeButtons.current.set(item.value, node)
            else closeButtons.current.delete(item.value)
          }}
          type="button"
          {...stylex.props(
            styles.control, sizeStyle[size], !item.disabled && [styles.hover, styles.press],
            styles.close, item.disabled && styles.blocked,
          )}
          aria-label={`Close ${item.label}`}
          disabled={item.disabled}
          tabIndex={-1}
          onClick={() => close(item)}
        ><X {...stylex.props(styles.closeIcon)} aria-hidden="true" /></button>)}
      </div> : <div {...stripProps} {...tablistProps}>{tabs}</div>}
      {end != null && <div {...stylex.props(styles.end)}>{end}</div>}
    </div>
    {items.map((item, index) => <div
      key={item.value}
      id={`${id}-panel-${index}`}
      role="tabpanel"
      aria-labelledby={`${id}-tab-${index}`}
      {...stylex.props(styles.panel, flush && styles.flushPanel, item.value !== selected && styles.hidden)}
      tabIndex={item.panel == null ? undefined : 0}
      hidden={item.value !== selected}
    >{item.panel}</div>)}
  </div>
}
