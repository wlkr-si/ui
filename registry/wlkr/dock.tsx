"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type DockItem = {
  label: string
  icon: React.ReactNode
  /** Renders the item as a link. Without it the item is a button. */
  href?: string
  onSelect?: () => void
  /** Marks the current page or tool with a green dot. */
  active?: boolean
  disabled?: boolean
}

export type DockProps = Omit<React.HTMLAttributes<HTMLElement>, "children" | "style"> & {
  items: DockItem[]
  /** Resting tile size in pixels, 32–72. */
  size?: number
  /** Peak scale of the tile under the pointer, 1–2.5. */
  magnification?: number
  /** How far along the row the pointer's pull reaches, in pixels, 40–320. */
  distance?: number
  /** Accessible name for the navigation landmark. */
  label?: string
  /** Where the dock sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Dock has. It keeps its own fallbacks, so it renders without the WLKR theme. Its colours are written in
 *  place in the styles: tiles are var(--muted, #f3f3f3), ink var(--foreground, currentColor), the inverse
 *  var(--background, #fff), the focus ring var(--ring, currentColor) and the active dot var(--brand, #33f282). */
const local = {
  /** Room above the row for the name tag, on top of the room the magnified tiles need. */
  headroom: "32px",
  sidePad: "8px",
  footPad: "12px",
  gap: "8px",
  corner: "2px",
  /** Small tiles still get a 44px hit area. */
  hit: "44px",
  fade: "120ms",
  ring: "2px",
  ringGap: "4px",
  dimmed: 0.4,
  dot: "4px",
  tagPad: "4px 6px",
  tagSize: "11px",
  tagLeading: "14px",
  tagRise: "4px",
  tagIn: "140ms",
  tagEase: "cubic-bezier(.2,.7,.2,1)",
}

const tagIn = stylex.keyframes({ from: { opacity: 0, transform: `translateY(${local.tagRise})` } })

const styles = stylex.create({
  root: {
    /** Magnified tiles rise this far above the row; nothing rises on touch screens, coarse pointers or with reduced motion. */
    "--wlkr-dock-lift": {
      default: "calc(var(--wlkr-dock-size) * (var(--wlkr-dock-mag) - 1))",
      "@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)": "0px",
    },
    position: "relative",
    display: "flex",
    boxSizing: "border-box",
    width: "100%",
    minWidth: 0,
    maxWidth: "100%",
    paddingTop: `calc(${local.headroom} + var(--wlkr-dock-lift))`,
    paddingInline: local.sidePad,
    paddingBottom: local.footPad,
    overflowX: "auto",
    overflowY: "hidden",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": { display: "none" },
  },
  /** The resting tile size and the peak scale, from props. */
  geometry: (size: string, magnification: number) => ({ "--wlkr-dock-size": size, "--wlkr-dock-mag": magnification }),
  list: {
    display: "flex",
    gap: local.gap,
    flex: "none",
    marginBlock: 0,
    marginInline: "auto",
    padding: 0,
    listStyle: "none",
  },
  slot: { position: "relative", flex: "none", width: "var(--wlkr-dock-size)", height: "var(--wlkr-dock-size)" },
  /** The frame loop writes --wlkr-dock-x and --wlkr-dock-s on each tile. */
  tile: {
    "--wlkr-dock-x": "0px",
    "--wlkr-dock-s": 1,
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: local.corner,
    backgroundColor: { default: "var(--muted, #f3f3f3)", ":focus-visible": "var(--foreground, currentColor)" },
    backgroundImage: "none",
    color: { default: "var(--foreground, currentColor)", ":focus-visible": "var(--background, #fff)" },
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    fontStyle: "inherit",
    lineHeight: "inherit",
    textDecoration: "none",
    cursor: "pointer",
    transformOrigin: "50% 100%",
    transform: "translate3d(var(--wlkr-dock-x), 0, 0) scale(var(--wlkr-dock-s))",
    transitionProperty: { default: "background-color, color", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    transitionTimingFunction: "ease",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--ring, currentColor)" },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
    "::before": {
      content: "''",
      position: "absolute",
      inset: `min(0px, calc((var(--wlkr-dock-size) - ${local.hit}) / 2))`,
    },
  },
  hover: {
    backgroundColor: {
      default: "var(--muted, #f3f3f3)",
      ":focus-visible": "var(--foreground, currentColor)",
      "@media (hover: hover)": { default: "var(--muted, #f3f3f3)", ":focus-visible": "var(--foreground, currentColor)", ":hover": "var(--foreground, currentColor)" },
    },
    color: {
      default: "var(--foreground, currentColor)",
      ":focus-visible": "var(--background, #fff)",
      "@media (hover: hover)": { default: "var(--foreground, currentColor)", ":focus-visible": "var(--background, #fff)", ":hover": "var(--background, #fff)" },
    },
  },
  disabled: { opacity: local.dimmed, cursor: "default" },
  /** A small brand square under the current tile, kept the same size however far the tile grows. */
  active: {
    "::after": {
      content: "''",
      position: "absolute",
      top: "100%",
      left: "50%",
      width: `calc(${local.dot} / var(--wlkr-dock-s))`,
      height: `calc(${local.dot} / var(--wlkr-dock-s))`,
      marginTop: `calc(${local.dot} / var(--wlkr-dock-s))`,
      transform: "translateX(-50%)",
      backgroundColor: "var(--brand, #33f282)",
    },
  },
  icon: { "--wlkr-icon-size": "100%", display: "flex", width: "45%", height: "45%", pointerEvents: "none" },
  /** The frame loop places the name tag with a transform. */
  label: { position: "absolute", left: 0, bottom: 0, pointerEvents: "none", whiteSpace: "nowrap" },
  tag: {
    display: "block",
    padding: local.tagPad,
    backgroundColor: "var(--foreground, currentColor)",
    color: "var(--background, #fff)",
    fontSize: local.tagSize,
    fontWeight: 500,
    lineHeight: local.tagLeading,
    animationName: { default: tagIn, [media.reducedMotion]: "none" },
    animationDuration: local.tagIn,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    animationTimingFunction: local.tagEase,
  },
})


const clamp = (value: number | undefined, min: number, max: number, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback

/** A row of square tools that leans toward the pointer: the nearest tiles grow from a fixed baseline and their neighbours follow. */
export function Dock({ items, size, magnification, distance, label = "Dock", className, xstyle, onKeyDown, ...props }: DockProps) {
  const rootRef = React.useRef<HTMLElement>(null)
  const labelRef = React.useRef<HTMLSpanElement>(null)
  const slots = React.useRef<(HTMLLIElement | null)[]>([])
  const tiles = React.useRef<(HTMLElement | null)[]>([])
  const hotRef = React.useRef<number | null>(null)
  const placeRef = React.useRef<(() => void) | null>(null)
  const [hot, setHot] = React.useState<number | null>(null)
  const tile = clamp(size, 32, 72, 44)
  const peak = clamp(magnification, 1, 2.5, 1.6)
  const reach = clamp(distance, 40, 320, 120)
  const count = items.length

  React.useLayoutEffect(() => {
    hotRef.current = hot
    placeRef.current?.()
  }, [hot])

  React.useEffect(() => {
    const root = rootRef.current
    const tag = labelRef.current
    if (!root || !tag) return
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const scales = new Float64Array(count).fill(1)
    const shifts = new Float64Array(count)
    let centers: number[] = []
    let pointer: number | null = null
    let hovering = false
    let frame = 0, last = 0

    const magnifies = () => fine.matches && !motion.matches && peak > 1
    const measure = () => { centers = slots.current.slice(0, count).map(slot => slot ? slot.offsetLeft + tile / 2 : 0) }
    const targetFor = (i: number) => {
      const d = pointer === null ? reach : Math.abs(pointer - centers[i])
      return d >= reach ? 1 : 1 + (peak - 1) * (1 + Math.cos((Math.PI * d) / reach)) / 2
    }
    const place = () => {
      const i = hotRef.current
      if (i === null || i >= count) return
      const width = tag.offsetWidth
      const left = root.scrollLeft + 4, right = root.scrollLeft + root.clientWidth - width - 4
      const x = Math.min(Math.max(centers[i] + shifts[i] - width / 2, left), Math.max(left, right))
      const slot = slots.current[i]
      const floor = slot ? root.clientHeight - slot.offsetTop - tile : 0
      tag.style.transform = `translate3d(${x}px,${-(floor + scales[i] * tile + 8)}px,0)`
    }
    const apply = () => {
      let grown = 0
      for (let i = 0; i < count; i++) grown += (scales[i] - 1) * tile
      let run = -grown / 2
      for (let i = 0; i < count; i++) {
        const growth = (scales[i] - 1) * tile
        shifts[i] = run + growth / 2
        run += growth
        tiles.current[i]?.style.setProperty("--wlkr-dock-x", `${shifts[i]}px`)
        tiles.current[i]?.style.setProperty("--wlkr-dock-s", `${scales[i]}`)
      }
      place()
    }
    const tick = (now: number) => {
      frame = 0
      const ease = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) * 18)
      last = now
      let moving = false
      for (let i = 0; i < count; i++) {
        const target = targetFor(i)
        scales[i] += (target - scales[i]) * ease
        if (Math.abs(target - scales[i]) < 0.002) scales[i] = target
        else moving = true
      }
      apply()
      if (moving) frame = requestAnimationFrame(tick)
    }
    const wake = () => {
      measure()
      if (!magnifies()) { pointer = null; scales.fill(1); apply(); return }
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const nearest = (x: number) => {
      let best: number | null = null
      for (let i = 0; i < count; i++) if (best === null || Math.abs(centers[i] + shifts[i] - x) < Math.abs(centers[best] + shifts[best] - x)) best = i
      return best
    }
    const focusedIndex = () => tiles.current.findIndex(node => node !== null && node === document.activeElement && node.matches(":focus-visible"))

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      hovering = true
      const x = event.clientX - root.getBoundingClientRect().left + root.scrollLeft
      pointer = x
      setHot(nearest(x))
      wake()
    }
    const leave = () => {
      hovering = false
      const focused = focusedIndex()
      pointer = focused >= 0 ? centers[focused] : null
      setHot(focused >= 0 ? focused : null)
      wake()
    }
    const focusIn = (event: FocusEvent) => {
      const index = tiles.current.indexOf(event.target as HTMLElement)
      if (index < 0 || !(event.target as HTMLElement).matches(":focus-visible")) return
      measure()
      pointer = centers[index]
      setHot(index)
      wake()
    }
    const focusOut = (event: FocusEvent) => {
      if (hovering || root.contains(event.relatedTarget as Node | null)) return
      pointer = null
      setHot(null)
      wake()
    }

    placeRef.current = place
    const resizer = new ResizeObserver(() => { measure(); apply() })
    resizer.observe(root)
    root.addEventListener("pointermove", move)
    root.addEventListener("pointerleave", leave)
    root.addEventListener("focusin", focusIn)
    root.addEventListener("focusout", focusOut)
    fine.addEventListener("change", wake)
    motion.addEventListener("change", wake)
    return () => {
      cancelAnimationFrame(frame)
      placeRef.current = null
      resizer.disconnect()
      root.removeEventListener("pointermove", move)
      root.removeEventListener("pointerleave", leave)
      root.removeEventListener("focusin", focusIn)
      root.removeEventListener("focusout", focusOut)
      fine.removeEventListener("change", wake)
      motion.removeEventListener("change", wake)
    }
  }, [count, tile, peak, reach])

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const enabled = items.flatMap((item, index) => item.disabled ? [] : [index])
    if (!enabled.length) return
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const steps: Record<string, number> = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }
    const from = enabled.indexOf(tiles.current.indexOf(event.target as HTMLElement))
    let target: number | undefined
    if (event.key === "Home") target = enabled[0]
    else if (event.key === "End") target = enabled[enabled.length - 1]
    else if (event.key in steps) target = enabled[((from < 0 ? 0 : from) + steps[event.key] + enabled.length) % enabled.length]
    if (target === undefined) return
    event.preventDefault()
    tiles.current[target]?.focus()
  }

  const sx = stylex.props(styles.root, styles.geometry(`${tile}px`, peak), xstyle)
  return (
    <nav {...props} ref={rootRef} aria-label={label} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} onKeyDown={handleKeyDown}>
      <ul {...stylex.props(styles.list)}>
        {items.map((item, index) => {
          const shared = {
            ref: (node: HTMLElement | null) => { tiles.current[index] = node },
            ...stylex.props(styles.tile, item.disabled ? styles.disabled : styles.hover, item.active && styles.active),
            "aria-label": item.label,
          }
          const icon = <span {...stylex.props(styles.icon)} data-wlkr-icons="" aria-hidden="true">{item.icon}</span>
          return (
            <li key={`${item.label}-${index}`} ref={node => { slots.current[index] = node }} {...stylex.props(styles.slot)}>
              {item.href !== undefined && item.disabled ? <a {...shared} role="link" aria-disabled="true">{icon}</a>
                : item.href !== undefined ? <a {...shared} href={item.href} aria-current={item.active ? "page" : undefined} onClick={item.onSelect}>{icon}</a>
                : <button {...shared} type="button" disabled={item.disabled} aria-current={item.active ? "true" : undefined} onClick={item.onSelect}>{icon}</button>}
            </li>
          )
        })}
      </ul>
      <span ref={labelRef} {...stylex.props(styles.label)} aria-hidden="true">
        {hot !== null && items[hot] ? <span key={hot} {...stylex.props(styles.tag)}>{items[hot].label}</span> : null}
      </span>
    </nav>
  )
}
