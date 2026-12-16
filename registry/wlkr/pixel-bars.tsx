"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, focus, media, space, text } from "./tokens.stylex"

export type PixelBarsDatum = { label: string; value: number }

export type PixelBarsProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "role" | "aria-label" | "aria-roledescription" | "style"> & {
  data: PixelBarsDatum[]
  /** Vertical resolution in cells, 4–40. */
  rows?: number
  /** The value drawn at full height. Defaults to the largest value; values clamp to 0…max. */
  max?: number
  /** Px between bars at full size, 0–16. */
  gap?: number
  formatValue?: (value: number) => string
  /** Accessible name of the chart, e.g. "Deploys per day". */
  label: string
  /** The bar drawn in brand green at rest. */
  highlight?: "max" | "last" | "none"
  /** Where the chart sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Scene = { pitch: number; height: number; rise: number; highlighted: number | null; active: number | null }

/** Effects only PixelBars has. Everything else comes from the tokens. */
const local = {
  ringGap: "4px",
  /** The narrowest the chart gets when it has few bars. */
  minWidth: "240px",
  dim: 0.45,
  /** Empty cells in dark mode: the border colour, faded. */
  offDark: 0.6,
  fade: "140ms",
  soft: "cubic-bezier(.2,.7,.2,1)",
  hidden: "1px",
}

const styles = stylex.create({
  root: {
    display: "block",
    width: "100%",
    minWidth: 0,
    color: color.contentPrimary,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  rootWidth: (maxWidth: string) => ({ maxWidth }),
  plot: {
    display: "block",
    width: "100%",
    height: "auto",
    overflow: "hidden",
    touchAction: "pan-y",
    cursor: "crosshair",
  },
  plotSize: (maxWidth: string, aspectRatio: string) => ({ maxWidth, aspectRatio }),
  /** Empty cells use a different colour in dark mode, read from the `.dark` class on the page root. */
  off: {
    fill: { default: color.fillSecondary, [stylex.when.ancestor(":is(.dark *)")]: color.borderDefault },
    fillOpacity: { default: null, [stylex.when.ancestor(":is(.dark *)")]: local.offDark },
  },
  ink: { fill: "currentColor" },
  brand: { fill: color.brand },
  fades: {
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    // valid-styles reads a timing function only from a string or template literal.
    transitionTimingFunction: `${local.soft}`,
  },
  /** While a bar is picked, the others step back. */
  dim: { opacity: local.dim },
  readout: {
    display: "flex",
    gap: space["1_5"],
    height: space[5],
    marginTop: space["2_5"],
    fontSize: text.xs,
    lineHeight: space[5],
    whiteSpace: "nowrap",
    overflow: "hidden",
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: "\"tnum\"",
    color: color.contentSecondary,
  },
  name: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
  value: { color: color.contentPrimary },
  hidden: {
    position: "absolute",
    width: local.hidden,
    height: local.hidden,
    padding: 0,
    margin: `calc(${local.hidden} * -1)`,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

const CELL = 24
const STAGGER = 25
const GROW = 350
const EMPTY_BARS = 12
const numberFormat = new Intl.NumberFormat("en-US")

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}
const ease = (t: number) => 1 - (1 - t) ** 3

const subscribeMotion = (notify: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", notify)
  return () => media.removeEventListener("change", notify)
}

/** A bar chart drawn in square cells. Bars build up cell by cell on view; point at one, or arrow to it, to read it. */
export function PixelBars({ data, rows = 12, max, gap = 3, formatValue, label, highlight = "max", className, xstyle, onKeyDown, onBlur, ...props }: PixelBarsProps) {
  const items = Array.isArray(data) ? data : []
  const labels = items.map(item => String(item?.label ?? ""))
  const values = items.map(item => {
    const value = Number(item?.value)
    return Number.isFinite(value) ? Math.max(0, value) : 0
  })
  const format = typeof formatValue === "function" ? formatValue : numberFormat.format
  const count = values.length
  const rowCount = Math.round(clamp(rows, 4, 40, 12))
  const spacing = clamp(gap, 0, 16, 3)
  const rise = Math.max(1, spacing)
  const peak = Math.max(0, ...values)
  const ceiling = typeof max === "number" && Number.isFinite(max) && max > 0 ? max : peak
  const targets = values.map(value => (ceiling > 0 ? Math.round((Math.min(value, ceiling) / ceiling) * rowCount) : 0))
  const pitch = CELL + spacing
  const width = (count || EMPTY_BARS) * pitch - spacing
  const height = rowCount * (CELL + rise) - rise
  const highlighted = count === 0 || highlight === "none" ? null : highlight === "last" ? count - 1 : values.indexOf(peak)

  const reduced = React.useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false)
  const [selection, setSelection] = React.useState<{ index: number; keyboard: boolean } | null>(null)
  const [inView, setInView] = React.useState(false)
  const active = selection && selection.index < count ? selection.index : null
  const root = React.useRef<HTMLDivElement>(null)
  const ink = React.useRef<SVGPathElement>(null)
  const brand = React.useRef<SVGPathElement>(null)
  const hot = React.useRef<SVGPathElement>(null)
  const shown = React.useRef<number[]>([])
  const scene = React.useRef<Scene>({ pitch, height, rise, highlighted, active })

  const draw = React.useCallback(() => {
    const { pitch, height, rise, highlighted, active } = scene.current
    const paths = { ink: "", brand: "", hot: "" }
    shown.current.forEach((level, bar) => {
      let path = ""
      for (let row = 0; row < Math.round(level); row++) path += `M${bar * pitch} ${height - CELL - row * (CELL + rise)}h${CELL}v${CELL}h-${CELL}z`
      paths[bar === active ? "hot" : bar === highlighted ? "brand" : "ink"] += path
    })
    ink.current?.setAttribute("d", paths.ink)
    brand.current?.setAttribute("d", paths.brand)
    hot.current?.setAttribute("d", paths.hot)
  }, [])

  React.useLayoutEffect(() => {
    scene.current = { pitch, height, rise, highlighted, active }
    draw()
  })

  React.useEffect(() => {
    const element = root.current
    if (!element) return
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      setInView(true)
      observer.disconnect()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const key = targets.join(",")
  React.useEffect(() => {
    const goal = key ? key.split(",").map(Number) : []
    if (reduced || !inView) {
      shown.current = reduced ? goal : goal.map(() => 0)
      draw()
      return
    }
    const from = goal.map((_, bar) => shown.current[bar] ?? 0)
    let raf = 0
    let start = 0
    const tick = (now: number) => {
      start ||= now
      let moving = false
      shown.current = goal.map((to, bar) => {
        const t = Math.min(1, Math.max(0, (now - start - bar * STAGGER) / GROW))
        if (t < 1) moving = true
        return from[bar] + (to - from[bar]) * ease(t)
      })
      draw()
      if (moving) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [key, inView, reduced, draw])

  const off = React.useMemo(() => {
    let path = ""
    for (let bar = 0; bar < count; bar++) for (let row = 0; row < rowCount; row++) path += `M${bar * pitch} ${height - CELL - row * (CELL + rise)}h${CELL}v${CELL}h-${CELL}z`
    return path
  }, [count, rowCount, pitch, height, rise])

  const pick = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (!count || !rect.width) return
    const x = ((event.clientX - rect.left) * width) / rect.width
    const index = Math.min(count - 1, Math.max(0, Math.floor((x + spacing / 2) / pitch)))
    setSelection(current => (current?.index === index && !current.keyboard ? current : { index, keyboard: false }))
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented || !count) return
    const arrow = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0
    let next: number | null
    if (arrow) next = active === null ? (highlighted ?? (arrow > 0 ? 0 : count - 1)) : Math.min(count - 1, Math.max(0, active + arrow))
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = count - 1
    else if (event.key === "Escape" && active !== null) next = null
    else return
    event.preventDefault()
    setSelection(next === null ? null : { index: next, keyboard: true })
  }

  const reading = active ?? highlighted
  const dimmed = active !== null && styles.dim
  return (
    <div
      {...props}
      ref={root}
      tabIndex={0}
      role="group"
      aria-roledescription="chart"
      aria-label={label}
      {...withClass(stylex.props(stylex.defaultMarker(), styles.root, styles.rootWidth(`max(${width}px, ${local.minWidth})`), xstyle), className)}
      onKeyDown={handleKeyDown}
      onBlur={event => { onBlur?.(event); setSelection(null) }}
    >
      <svg
        {...stylex.props(styles.plot, styles.plotSize(`${width}px`, `${width} / ${height}`))}
        viewBox={`0 0 ${width} ${height}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
        onPointerDown={pick}
        onPointerMove={pick}
        onPointerLeave={event => { if (event.pointerType !== "touch") setSelection(null) }}
      >
        <path {...stylex.props(styles.off)} d={off} />
        <path ref={ink} {...stylex.props(styles.ink, styles.fades, dimmed)} />
        <path ref={brand} {...stylex.props(styles.brand, styles.fades, dimmed)} />
        <path ref={hot} {...stylex.props(styles.ink)} />
      </svg>
      <div {...stylex.props(styles.readout)} aria-hidden="true">
        {reading !== null && <><span {...stylex.props(styles.name)}>{labels[reading]}</span><span>—</span><span {...stylex.props(styles.value)}>{format(values[reading])}</span></>}
      </div>
      <span {...stylex.props(styles.hidden)} aria-live="polite">{selection?.keyboard && active !== null ? `${labels[active]}, ${format(values[active])}` : ""}</span>
      <table {...stylex.props(styles.hidden)}>
        <caption>{label}</caption>
        <thead><tr><th scope="col">Label</th><th scope="col">Value</th></tr></thead>
        <tbody>{values.map((value, index) => <tr key={index}><th scope="row">{labels[index]}</th><td>{format(value)}</td></tr>)}</tbody>
      </table>
    </div>
  )
}
