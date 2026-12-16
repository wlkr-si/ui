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
  /** Controls pinned after the tabs, such as a button that opens another view. */
  end?: React.ReactNode
  /** The tabs head a flush AppShell: the strip sticks to the top at header height and the panels run edge to edge. */
  flush?: boolean
  /** Where the tabs sit in their layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type TabsEndLabelProps = Omit<React.ComponentProps<"span">, "style"> & {
  /** Where the label sits in its layout. */
  xstyle?: LayoutStyles
}

type Fade = "left" | "right" | "both"

/* A flush strip lines up with AppShell's content gutter: 24px, or 16px once the frame is narrower than 1024px.
   Container queries cannot read variables, so the width is written out. */
const narrowShell = "@container wlkr-app-shell (max-width: 1023px)"

const styles = stylex.create({
  root: { display: "grid", minInlineSize: 0, color: color.contentPrimary, fontFamily: "inherit" },
  bar: { display: "flex", alignItems: "center", minInlineSize: 0 },
  /** Only a strip with end controls measures itself; plain tabs keep their natural width. */
  measured: { containerName: "wlkr-tabs-bar", containerType: "inline-size" },
  /** A strip heading a flush frame is a region of its own: it stays put above the scrolling panel. */
  flushBar: {
    boxSizing: "border-box",
    position: "sticky",
    top: 0,
    zIndex: z.raised,
    minHeight: layout.headerH,
    /** With the list's focus room, the first tab's edge lines up with the page's gutter, which tightens in a narrow AppShell. */
    paddingInline: { default: space[5], [narrowShell]: space[3] },
    backgroundColor: color.surfacePage,
  },
  /** The end control keeps the same focus room as the list, so its edge lines up with the page's gutter too. */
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
  /** The side with hidden tabs fades out. The second mask layer keeps the hairline whole. */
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

  /** A tab, close button included, always fits inside the strip clear of its fades, so a focused tab is never cut off. */
  item: { display: "flex", flex: "none", alignItems: "center", borderRadius: radius.md, maxInlineSize: `calc(100% - 2 * ${space[8]})` },
  itemXs: { borderRadius: radius.sm },
  view: { backgroundColor: color.surfaceRaised },
  viewSelected: { backgroundColor: color.fillActive },

  /** Shared by the tab and its close button. */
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
  /** The tab of a closable view sits closer to its close button. */
  closable: { paddingInlineEnd: space[2] },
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

  close: { blockSize: control.hXs, inlineSize: control.hXs, paddingBlock: 0, paddingInline: 0, marginInlineEnd: space[1], position: { default: null, ":focus-visible": "relative" } },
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

  /** In a strip narrower than 520px the words stay for screen readers and the icon stands alone. */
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

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

function revealTab(list: HTMLDivElement, tab: HTMLButtonElement) {
  const item = (tab.parentElement ?? tab).getBoundingClientRect()
  const strip = list.getBoundingClientRect()
  // The scroll padding is the width of the edge fade, so the revealed tab lands clear of it.
  const inset = parseFloat(getComputedStyle(list).scrollPaddingInlineStart)
  const left = item.left - strip.left - inset
  const right = item.right - strip.right + inset
  if (left < 0) list.scrollBy({ left })
  else if (right > 0) list.scrollBy({ left: Math.min(right, left) })
}

/** The sides of the strip that have tabs scrolled out of view. */
function hiddenSides(list: HTMLDivElement): Fade | null {
  const strip = list.getBoundingClientRect()
  const tabs = Array.from(list.children, tab => tab.getBoundingClientRect())
  const left = tabs.some(tab => tab.left < strip.left - 1)
  const right = tabs.some(tab => tab.right > strip.right + 1)
  return left ? right ? "both" : "left" : right ? "right" : null
}

/** The words of an end control. A narrow strip keeps them for screen readers and shows the icon alone. */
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
  const list = React.useRef<HTMLDivElement>(null)
  const triggers = React.useRef(new Map<string, HTMLButtonElement>())
  const enabled = items.filter(item => !item.disabled)
  const selected = enabled.find(item => item.value === (value ?? localValue))?.value ?? enabled[0]?.value
  const views = variant === "views"

  React.useLayoutEffect(() => {
    const tab = selected === undefined ? undefined : triggers.current.get(selected)
    if (list.current && tab) revealTab(list.current, tab)
  }, [selected])

  // Runs again whenever the tabs change, since they may have been added, closed or renamed.
  React.useLayoutEffect(() => {
    const strip = list.current
    if (!strip) return
    const observer = new ResizeObserver(() => setFade(hiddenSides(strip)))
    for (const element of [strip, ...strip.children]) observer.observe(element)
    setFade(hiddenSides(strip))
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

  return <div {...props} {...withClass(stylex.props(styles.root, xstyle), className)} data-size={size} data-variant={variant}>
    <div {...stylex.props(styles.bar, end != null && styles.measured, flush && styles.flushBar)}>
      <div
        ref={list}
        {...stylex.props(styles.list, fade && fadeStyle[fade])}
        role="tablist"
        aria-label={label}
        aria-labelledby={labelledBy}
        tabIndex={-1}
        data-fade-left={fade === "left" || fade === "both" ? "" : undefined}
        data-fade-right={fade === "right" || fade === "both" ? "" : undefined}
        onScroll={event => setFade(hiddenSides(event.currentTarget))}
      >
        {items.map((item, index) => {
          const isSelected = item.value === selected
          const closable = views && item.closable && onClose
          const control = [styles.control, sizeStyle[size], !item.disabled && styles.hover, !item.disabled && styles.press]
          return <div key={item.value} {...stylex.props(styles.item, size === "xs" && styles.itemXs, views && styles.view, views && isSelected && styles.viewSelected)} role="presentation">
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
              {...stylex.props(
                control,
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
              onFocus={event => { if (list.current) revealTab(list.current, event.currentTarget) }}
              onKeyDown={event => handleKey(event, item)}
            >
              {item.icon && <span {...stylex.props(styles.icon, iconStyle[size])} data-wlkr-icons="" aria-hidden="true">{item.icon}</span>}
              <span {...stylex.props(styles.label)}>{item.label}</span>
            </button>
            {closable && <button
              type="button"
              {...stylex.props(control, styles.close, item.disabled && styles.blocked)}
              aria-label={`Close ${item.label}`}
              disabled={item.disabled}
              tabIndex={-1}
              onClick={() => close(item)}
            ><X {...stylex.props(styles.closeIcon)} aria-hidden="true" /></button>}
          </div>
        })}
      </div>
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
