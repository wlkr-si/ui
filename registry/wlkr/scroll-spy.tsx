"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type ScrollSpyItem = {
  /** The id of a section element in the document. */
  id: string
  label: string
  /** Indent level for sub-sections. */
  depth?: 0 | 1 | 2
}

export type ScrollSpyProps = Omit<React.HTMLAttributes<HTMLElement>, "children" | "style"> & {
  items: ScrollSpyItem[]
  /** Accessible name for the navigation landmark. */
  label?: string
  /** Pixels from the top of the viewport (or `root`) that count as the reading line, 0–600. */
  offset?: number
  /** Scroll container holding the sections. Defaults to the window. */
  root?: React.RefObject<HTMLElement | null>
  onActiveChange?: (id: string | null) => void
  /** Tighter 30px rows on every pointer, for a long table of contents beside docs. */
  compact?: boolean
  /** Where the list sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Layout = { height: number; slots: [number, number][] }

/** Values only ScrollSpy has. ScrollSpy keeps its own fallbacks, so it renders without the WLKR theme. Its colours are
 *  written in place in the styles, because StyleX's lint wants literals there: ink is var(--foreground, currentColor),
 *  muted links var(--muted-foreground, #696969) and the focus ring var(--ring, currentColor). */
const local = {
  size: "13px",
  leading: "18px",
  tracking: "-.005em",
  markerLeft: "-6px",
  markerWidth: "14px",
  barLeft: "6px",
  barWidth: "2px",
  barEnd: "1px",
  /** The head springs to the new item; the tail follows more slowly, so the marker stretches between them. */
  fast: "240ms",
  slow: "480ms",
  spring: "cubic-bezier(.3,1.3,.5,1)",
  settle: "cubic-bezier(.5,0,.2,1)",
  link: "32px",
  linkTouch: "44px",
  padEnd: "4px",
  pad0: "16px",
  pad1: "28px",
  pad2: "40px",
  tint: "120ms",
  ring: "2px",
  ringGap: "3px",
}

const styles = stylex.create({
  root: { display: "block", fontSize: local.size, lineHeight: local.leading, letterSpacing: local.tracking },
  track: { position: "relative" },
  defs: { position: "absolute", width: 0, height: 0 },
  marker: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: local.markerLeft,
    width: local.markerWidth,
    pointerEvents: "none",
    visibility: "hidden",
  },
  ready: { visibility: "visible" },
  goo: (filter: string) => ({ filter }),
  bar: { position: "absolute", left: local.barLeft, width: local.barWidth, backgroundColor: "var(--foreground, currentColor)" },
  end: { top: 0, height: local.barEnd, transformOrigin: "0 0" },
  place: (transform: string) => ({ transform }),
  span: (top: string, bottom: string) => ({ top, bottom }),
  headLive: {
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.fast,
    // valid-styles reads a timing function only from a string or template literal.
    transitionTimingFunction: `${local.spring}`,
  },
  tailLive: {
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.slow,
    transitionTimingFunction: `${local.settle}`,
  },
  /** Moving down, the bottom leads; moving up, the top does. */
  neckDown: {
    transitionProperty: { default: "bottom, top", [media.reducedMotion]: "none" },
    transitionDuration: `${local.fast}, ${local.slow}`,
    transitionTimingFunction: `${local.spring}, ${local.settle}`,
  },
  neckUp: {
    transitionProperty: { default: "top, bottom", [media.reducedMotion]: "none" },
    transitionDuration: `${local.fast}, ${local.slow}`,
    transitionTimingFunction: `${local.spring}, ${local.settle}`,
  },
  list: { margin: 0, padding: 0, listStyle: "none" },
  compact: { minHeight: "30px" },
  link: {
    display: "flex",
    alignItems: "center",
    minHeight: { default: local.link, [media.coarse]: local.linkTouch },
    paddingTop: 0,
    paddingRight: local.padEnd,
    paddingBottom: 0,
    paddingLeft: local.pad0,
    color: {
      default: "var(--muted-foreground, #696969)",
      "@media (hover: hover)": { default: "var(--muted-foreground, #696969)", ":hover": "var(--foreground, currentColor)" },
    },
    textDecoration: "none",
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: local.tint,
    transitionTimingFunction: "ease",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--ring, currentColor)" },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  depth1: { paddingLeft: local.pad1 },
  depth2: { paddingLeft: local.pad2 },
  current: { color: "var(--foreground, currentColor)" },
})

const depthStyle = [null, styles.depth1, styles.depth2] as const

const clamp = (value: number | undefined, min: number, max: number, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback
const sameLayout = (a: Layout, b: Layout) => a.height === b.height && a.slots.length === b.slots.length && a.slots.every((slot, index) => slot[0] === b.slots[index][0] && slot[1] === b.slots[index][1])

/** An "on this page" list whose liquid marker follows the section being read, stretching between far-apart items. */
export function ScrollSpy({ items, label = "On this page", offset, root, onActiveChange, compact = false, className, xstyle, ...props }: ScrollSpyProps) {
  const track = React.useRef<HTMLDivElement>(null)
  const texts = React.useRef<(HTMLSpanElement | null)[]>([])
  const activeRef = React.useRef<string | null>(null)
  const changeRef = React.useRef(onActiveChange)
  const lockRef = React.useRef(0)
  const scheduleRef = React.useRef<(() => void) | null>(null)
  const [active, setActive] = React.useState<string | null>(null)
  const [layout, setLayout] = React.useState<Layout | null>(null)
  const [live, setLive] = React.useState(false)
  const [travel, setTravel] = React.useState({ y: 0, direction: "down" as "down" | "up" })
  const filter = `wlkr-scroll-spy-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const reading = clamp(offset, 0, 600, 96)
  const count = items.length
  const itemKey = items.map(item => item.id).join("\u0000")

  const activeIndex = items.findIndex(item => item.id === active)
  const slot = activeIndex >= 0 ? layout?.slots[activeIndex] : undefined
  const ready = Boolean(layout && slot && slot[1] > 0)
  if (slot && slot[0] !== travel.y) setTravel({ y: slot[0], direction: slot[0] < travel.y ? "up" : "down" })

  React.useEffect(() => { changeRef.current = onActiveChange }, [onActiveChange])

  const commit = React.useCallback((id: string | null) => {
    if (id === activeRef.current) return
    activeRef.current = id
    setActive(id)
    changeRef.current?.(id)
  }, [])

  /** Holds the clicked item until the scroll has been quiet for `ms`. */
  const hold = React.useCallback((ms: number) => {
    window.clearTimeout(lockRef.current)
    lockRef.current = window.setTimeout(() => { lockRef.current = 0; scheduleRef.current?.() }, ms)
  }, [])

  React.useEffect(() => {
    const container = root?.current ?? null
    const scroller: HTMLElement | Window = container ?? window
    const ids = itemKey ? itemKey.split("\u0000") : []
    let frame = 0
    const compute = () => {
      frame = 0
      if (lockRef.current) return
      const targets = ids.flatMap(id => { const element = document.getElementById(id); return element ? [{ id, element }] : [] })
      if (!targets.length) return commit(null)
      const line = (container ? container.getBoundingClientRect().top + container.clientTop : 0) + reading
      let current = targets[0].id
      for (const target of targets) if (target.element.getBoundingClientRect().top <= line + 1) current = target.id
      const [position, view, full] = container
        ? [container.scrollTop, container.clientHeight, container.scrollHeight]
        : [window.scrollY, window.innerHeight, document.documentElement.scrollHeight]
      if (full > view + 1 && position + view >= full - 2) current = targets[targets.length - 1].id
      commit(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(compute) }
    const scrolled = () => { if (lockRef.current) hold(150); else schedule() }
    scheduleRef.current = schedule
    const resizer = new ResizeObserver(schedule)
    resizer.observe(container ?? document.body)
    if (container) Array.from(container.children).forEach(child => resizer.observe(child))
    scroller.addEventListener("scroll", scrolled, { passive: true })
    window.addEventListener("resize", schedule, { passive: true })
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(lockRef.current)
      lockRef.current = 0
      scheduleRef.current = null
      resizer.disconnect()
      scroller.removeEventListener("scroll", scrolled)
      window.removeEventListener("resize", schedule)
    }
  }, [itemKey, reading, root, commit, hold])

  React.useEffect(() => {
    const element = track.current
    if (!element) return
    const measure = () => {
      const next = { height: element.offsetHeight, slots: texts.current.slice(0, count).map((text): [number, number] => text ? [text.offsetTop, text.offsetHeight] : [0, 0]) }
      setLayout(previous => previous && sameLayout(previous, next) ? previous : next)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    texts.current.slice(0, count).forEach(text => { if (text) observer.observe(text) })
    return () => observer.disconnect()
  }, [count, itemKey])

  // The first placement lands without motion; transitions switch on two frames later.
  React.useEffect(() => {
    if (!ready || live) return
    let inner = 0
    const outer = requestAnimationFrame(() => { inner = requestAnimationFrame(() => setLive(true)) })
    return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner) }
  }, [ready, live])

  function jump(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    const container = root?.current ?? null
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    const top = target.getBoundingClientRect().top - reading
    if (container) container.scrollTo({ top: container.scrollTop + top - container.getBoundingClientRect().top - container.clientTop, behavior })
    else window.scrollTo({ top: window.scrollY + top, behavior })
    history.replaceState(history.state, "", `#${id}`)
    hold(800)
    commit(id)
    if (event.detail !== 0) return
    // Keyboard activation: carry focus to the section so the next Tab continues from there.
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1")
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true })
    }
    target.focus({ preventScroll: true })
  }

  const y = slot?.[0] ?? 0, height = slot?.[1] ?? 0
  const block = styles.place(`translate3d(0,${y}px,0) scaleY(${height})`)
  const moving = ready && live
  const sx = stylex.props(styles.root, xstyle)
  return (
    <nav {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} aria-label={label} data-ready={ready} data-live={moving} data-direction={travel.direction}>
      <div ref={track} {...stylex.props(styles.track)}>
        <svg {...stylex.props(styles.defs)} aria-hidden="true" focusable="false">
          <filter id={filter} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
            <feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 14 -5" />
          </filter>
        </svg>
        <span {...stylex.props(styles.marker, ready && styles.ready, styles.goo(`url(#${filter})`))} aria-hidden="true">
          <span {...stylex.props(styles.bar, styles.end, block, moving && styles.tailLive)} />
          <span {...stylex.props(styles.bar, styles.span(`${y}px`, `${Math.max(0, (layout?.height ?? 0) - y - height)}px`), moving && (travel.direction === "up" ? styles.neckUp : styles.neckDown))} />
          <span {...stylex.props(styles.bar, styles.end, block, moving && styles.headLive)} />
        </span>
        <ul {...stylex.props(styles.list)}>
          {items.map((item, index) => (
            <li key={`${item.id}-${index}`}>
              <a href={`#${item.id}`} {...stylex.props(styles.link, compact && styles.compact, depthStyle[item.depth ?? 0], item.id === active && styles.current)} data-depth={item.depth ?? 0} aria-current={item.id === active ? "location" : undefined} onClick={event => jump(event, item.id)}>
                <span ref={node => { texts.current[index] = node }}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
