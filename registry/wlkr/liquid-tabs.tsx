"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, ease, focus, media, space, text, weight } from "./tokens.stylex"

export type LiquidTabsItem = { value: string; label: React.ReactNode; disabled?: boolean }

export type LiquidTabsProps = Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "children" | "role" | "onChange" | "style"> & {
  items: LiquidTabsItem[]
  /** Controlled selection. Pair with `onValueChange`. */
  value?: string
  onValueChange?: (value: string) => void
  /** Uncontrolled starting selection. Defaults to the first enabled item. */
  defaultValue?: string
  /** Accessible name for the group. */
  label: string
  /** "ink": a foreground blob with background text. "brand": a green blob with brand-foreground text. */
  tone?: "ink" | "brand"
  size?: "sm" | "md"
  /** Where the tabs sit in their layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Layout = { width: number; slots: [number, number][] }

/** Values only LiquidTabs has. Everything else comes from the tokens. */
const local = {
  /** Every option keeps a 44px hit height. */
  hit: "44px",
  tracking: "-.01em",
  /** The small drop sits further inside its option. */
  insetSm: "9px",
  /** The share of the drop's height the neck keeps. */
  neck: ".42",
  /** The label turns to the drop's ink as the drop lands. */
  inkFade: "140ms",
  inkDelay: "120ms",
  ringGap: "4px",
  dim: ".4",
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    maxWidth: `calc(100% + 2 * ${space["1_5"]})`,
    margin: `calc(-1 * ${space["1_5"]})`,
    padding: space["1_5"],
    overflowX: "auto",
    overflowY: "hidden",
    scrollbarWidth: "none",
    verticalAlign: "middle",
    "::-webkit-scrollbar": { display: "none" },
  },
  row: { position: "relative", display: "inline-flex", flex: "none" },
  filterDefs: { position: "absolute", width: 0, height: 0 },
  blob: { position: "absolute", inset: 0, pointerEvents: "none", visibility: "hidden" },
  shown: { visibility: "visible" },
  goo: (filter: string) => ({ filter }),

  /** The drop is three shapes: a head and a tail that travel, and a neck between them. */
  shape: { position: "absolute", left: 0, backgroundColor: color.contentPrimary },
  brand: { backgroundColor: color.brand },
  end: { top: space["1_5"], bottom: space["1_5"], width: "1px", transformOrigin: "0 0" },
  endSm: { top: local.insetSm, bottom: local.insetSm },
  neck: { top: "50%", height: `calc((100% - 2 * ${space["1_5"]}) * ${local.neck})`, transform: "translateY(-50%)" },
  neckSm: { height: `calc((100% - 2 * ${local.insetSm}) * ${local.neck})` },
  place: (transform: string) => ({ transform }),
  span: (left: string, right: string) => ({ left, right }),
  /** The head leads with a spring and the tail follows slower, so the drop stretches. */
  headLive: {
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.slow,
    transitionTimingFunction: ease.spring,
  },
  tailLive: {
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.slower,
    transitionTimingFunction: ease.inOut,
  },
  neckForward: {
    transitionProperty: { default: "right, left", [media.reducedMotion]: "none" },
    transitionDuration: `${duration.slow}, ${duration.slower}`,
    transitionTimingFunction: `${ease.spring}, ${ease.inOut}`,
  },
  neckBack: {
    transitionProperty: { default: "left, right", [media.reducedMotion]: "none" },
    transitionDuration: `${duration.slow}, ${duration.slower}`,
    transitionTimingFunction: `${ease.spring}, ${ease.inOut}`,
  },

  option: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "none",
    minHeight: local.hit,
    paddingBlock: 0,
    paddingInline: space[4],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: "transparent",
    fontFamily: "inherit",
    fontSize: text.md,
    fontWeight: weight.medium,
    lineHeight: 1,
    letterSpacing: local.tracking,
    whiteSpace: "nowrap",
    color: color.contentSecondary,
    cursor: "pointer",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  optionSm: { paddingInline: space[3], fontSize: text.sm },
  optionLive: {
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: "ease",
  },
  hover: { color: { default: color.contentSecondary, "@media (hover: hover)": { default: color.contentSecondary, ":hover": color.contentPrimary } } },
  checked: { color: color.contentPrimary },
  inkOnDrop: { color: color.surfacePage },
  brandInkOnDrop: { color: color.brandInk },
  checkedLive: {
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: local.inkFade,
    transitionTimingFunction: "ease",
    transitionDelay: local.inkDelay,
  },
  blocked: { opacity: local.dim, cursor: "default" },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

// The neck stops short of the drop's ends; flush with them, the goo filter swells it into a bump on the resting edge.
const NECK_INSET = 6

const sameLayout = (a: Layout, b: Layout) => a.width === b.width && a.slots.length === b.slots.length && a.slots.every((slot, index) => slot[0] === b.slots[index][0] && slot[1] === b.slots[index][1])

/** A segmented control whose selection is a drop of ink: it stretches toward the new option, necks, snaps across and settles. */
export function LiquidTabs({ items, value, onValueChange, defaultValue, label, tone = "ink", size = "md", className, xstyle, onKeyDown, ...props }: LiquidTabsProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const row = React.useRef<HTMLDivElement>(null)
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const scrolled = React.useRef(false)
  const [internal, setInternal] = React.useState(defaultValue)
  const [layout, setLayout] = React.useState<Layout | null>(null)
  const [live, setLive] = React.useState(false)
  const [travel, setTravel] = React.useState({ x: 0, direction: "forward" as "forward" | "back" })
  const filter = `wlkr-liquid-tabs-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

  const firstEnabled = items.findIndex(item => !item.disabled)
  const current = value !== undefined ? value : internal ?? items[firstEnabled]?.value
  const activeIndex = items.findIndex(item => item.value === current)
  const focusIndex = activeIndex >= 0 && !items[activeIndex].disabled ? activeIndex : firstEnabled
  const slot = activeIndex >= 0 ? layout?.slots[activeIndex] : undefined
  const ready = Boolean(layout && slot && slot[1] > 0)
  // Remember which way the drop last travelled; the neck's leading edge depends on it.
  if (slot && slot[0] !== travel.x) setTravel({ x: slot[0], direction: slot[0] < travel.x ? "back" : "forward" })

  const count = items.length
  const itemKey = items.map(item => item.value).join("\u0000")
  React.useEffect(() => {
    const element = row.current
    if (!element) return
    let cancelled = false
    const measure = () => {
      if (cancelled) return
      const slots = buttons.current.slice(0, count).map((button): [number, number] => button ? [button.offsetLeft, button.offsetWidth] : [0, 0])
      const next = { width: element.offsetWidth, slots }
      setLayout(previous => previous && sameLayout(previous, next) ? previous : next)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    buttons.current.slice(0, count).forEach(button => { if (button) observer.observe(button) })
    document.fonts?.ready.then(measure).catch(() => {})
    return () => { cancelled = true; observer.disconnect() }
  }, [count, itemKey])

  // The first placement lands without motion; transitions switch on two frames later.
  React.useEffect(() => {
    if (!ready || live) return
    let inner = 0
    const outer = requestAnimationFrame(() => { inner = requestAnimationFrame(() => setLive(true)) })
    return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner) }
  }, [ready, live])

  React.useEffect(() => {
    const scroller = root.current, button = buttons.current[activeIndex]
    if (!scroller || !button || scroller.scrollWidth <= scroller.clientWidth) return
    const smooth = scrolled.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    scrolled.current = true
    const outer = scroller.getBoundingClientRect(), inner = button.getBoundingClientRect()
    const shift = inner.left < outer.left + 6 ? inner.left - outer.left - 6 : inner.right > outer.right - 6 ? inner.right - outer.right + 6 : 0
    if (shift) scroller.scrollBy({ left: shift, behavior: smooth ? "smooth" : "auto" })
  }, [activeIndex, layout])

  function select(index: number) {
    const next = items[index]
    if (!next || next.disabled) return
    if (value === undefined) setInternal(next.value)
    if (next.value !== current) onValueChange?.(next.value)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const enabled = items.flatMap((item, index) => item.disabled ? [] : [index])
    if (!enabled.length) return
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const steps: Record<string, number> = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }
    const from = enabled.indexOf(buttons.current.indexOf(event.target as HTMLButtonElement))
    let target: number | undefined
    if (event.key === "Home") target = enabled[0]
    else if (event.key === "End") target = enabled[enabled.length - 1]
    else if (event.key in steps) {
      const step = steps[event.key]
      const start = from < 0 ? (step > 0 ? -1 : 0) : from
      target = enabled[(start + step + enabled.length) % enabled.length]
    }
    if (target === undefined) return
    event.preventDefault()
    select(target)
    buttons.current[target]?.focus()
  }

  const x = slot?.[0] ?? 0, width = slot?.[1] ?? 0
  const block = styles.place(`translate3d(${x}px,0,0) scaleX(${width})`)
  const moving = ready && live
  const small = size === "sm"
  const shape = [styles.shape, tone === "brand" && styles.brand]
  return (
    <div {...props} ref={root} role="radiogroup" aria-label={label} {...withClass(stylex.props(styles.root, xstyle), className)} data-tone={tone} data-size={size} onKeyDown={handleKeyDown}>
      <div ref={row} {...stylex.props(styles.row)}>
        <svg {...stylex.props(styles.filterDefs)} aria-hidden="true" focusable="false">
          <filter id={filter} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
            <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 16 -7" />
          </filter>
        </svg>
        <span {...stylex.props(styles.blob, ready && styles.shown, styles.goo(`url(#${filter})`))} aria-hidden="true">
          <span {...stylex.props(shape, styles.end, small && styles.endSm, moving && styles.tailLive, block)} />
          <span {...stylex.props(shape, styles.neck, small && styles.neckSm, moving && (travel.direction === "back" ? styles.neckBack : styles.neckForward), styles.span(`${x + NECK_INSET}px`, `${Math.max(0, (layout?.width ?? 0) - x - width) + NECK_INSET}px`))} />
          <span {...stylex.props(shape, styles.end, small && styles.endSm, moving && styles.headLive, block)} />
        </span>
        {items.map((item, index) => {
          const checked = index === activeIndex
          return <button
            key={item.value}
            ref={node => { buttons.current[index] = node }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={index === focusIndex ? 0 : -1}
            disabled={item.disabled}
            {...stylex.props(
              styles.option,
              small && styles.optionSm,
              moving && styles.optionLive,
              !item.disabled && !checked && styles.hover,
              checked && styles.checked,
              checked && ready && (tone === "brand" ? styles.brandInkOnDrop : styles.inkOnDrop),
              checked && moving && styles.checkedLive,
              item.disabled && styles.blocked,
            )}
            onClick={() => select(index)}
          >
            {item.label}
          </button>
        })}
      </div>
    </div>
  )
}
