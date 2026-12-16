"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, focus, media, space, text } from "./tokens.stylex"

export type HeatGridProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "style"> & {
  /** One entry per day, ISO `YYYY-MM-DD`. Missing days count as 0; repeated days add up. */
  data: { date: string; count: number }[]
  /** ISO date of the last day shown. Required so server and client agree. */
  end: string
  /** Columns, 4–53. */
  weeks?: number
  /** 0 starts each column on Sunday, 1 on Monday. */
  weekStart?: 0 | 1
  /** Ascending thresholds for intensity 1…4. Defaults to quantiles of the visible busy days. */
  levels?: number[]
  /** Cell size and gap in px. */
  cell?: number
  gap?: number
  formatDate?: (date: Date) => string
  unit?: [singular: string, plural: string]
  /** Accessible name of the grid. */
  label: string
  showMonths?: boolean
  /** Where the grid sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only HeatGrid has. Everything else comes from the tokens. */
const local = {
  /** Room around the grid for the hover and focus outlines. */
  inset: "3px",
  ringGap: "3px",
  cellGap: "1px",
  cellRadius: "1px",
  hoverRing: "1px",
  legendGap: "3px",
  monthsHeight: "13px",
  monthsLeading: "11px",
  readoutMin: "200px",
  /** Ink steps for intensity 1 to 3; 4 is brand green. */
  level1: 0.25,
  level2: 0.5,
  level3: 0.8,
  /** Empty days in dark mode: the border colour, faded. */
  emptyDark: 0.6,
  enter: "280ms",
  enterEase: "cubic-bezier(.2,.7,.2,1)",
  enterFrom: "scale(.3)",
}

const enter = stylex.keyframes({ from: { opacity: 0, transform: local.enterFrom } })

const styles = stylex.create({
  root: {
    display: "block",
    width: "100%",
    color: color.contentPrimary,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: "\"tnum\"",
  },
  /** Cell size and gap come from props, so they travel as custom properties to every cell and row. */
  geometry: (cell: string, gap: string, maxWidth: string) => ({
    "--wlkr-heat-grid-cell": cell,
    "--wlkr-heat-grid-gap": gap,
    maxWidth,
  }),
  scroll: {
    display: "block",
    boxSizing: "border-box",
    contain: "inline-size",
    padding: local.inset,
    overflowX: "auto",
    overflowY: "hidden",
    direction: "rtl",
    scrollbarWidth: "thin",
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  plane: {
    direction: "ltr",
    display: "flex",
    flexDirection: "column",
    gap: "var(--wlkr-heat-grid-gap)",
    width: "max-content",
  },
  months: {
    position: "relative",
    height: local.monthsHeight,
    overflow: "hidden",
    fontSize: text["2xs"],
    lineHeight: local.monthsLeading,
    color: color.contentSecondary,
  },
  month: { position: "absolute", top: 0 },
  monthAt: (left: string) => ({ left }),
  row: { display: "flex", gap: "var(--wlkr-heat-grid-gap)" },
  cell: {
    position: "relative",
    flex: "none",
    width: "var(--wlkr-heat-grid-cell)",
    height: "var(--wlkr-heat-grid-cell)",
    borderRadius: local.cellRadius,
    "::before": {
      content: "''",
      position: "absolute",
      inset: 0,
      borderRadius: "inherit",
      backgroundColor: color.contentPrimary,
    },
  },
  swatch: { width: space["2_5"], height: space["2_5"] },
  /** Empty days use a different colour in dark mode, read from the `.dark` class on the page root. */
  level0: {
    "::before": {
      backgroundColor: { default: color.fillSecondary, [stylex.when.ancestor(":is(.dark *)")]: color.borderDefault },
      opacity: { default: null, [stylex.when.ancestor(":is(.dark *)")]: local.emptyDark },
    },
  },
  level1: { "::before": { opacity: local.level1 } },
  level2: { "::before": { opacity: local.level2 } },
  level3: { "::before": { opacity: local.level3 } },
  level4: { "::before": { backgroundColor: color.brand } },
  /** A grid that starts out of view waits unseen until it scrolls in, then its cells ripple in from the left. */
  waiting: { opacity: { default: 0, [media.reducedMotion]: 1 } },
  entering: {
    animationName: { default: enter, [media.reducedMotion]: "none" },
    animationDuration: local.enter,
    // valid-styles reads a timing function only from a string or template literal.
    animationTimingFunction: `${local.enterEase}`,
    animationFillMode: "both",
  },
  delay: (delay: string) => ({ animationDelay: delay }),
  hover: {
    outlineWidth: local.hoverRing,
    outlineStyle: "solid",
    outlineColor: color.contentPrimary,
    outlineOffset: local.cellGap,
    zIndex: 1,
  },
  /** The current day shows a focus ring while the grid itself has keyboard focus. */
  active: {
    outlineWidth: { default: null, [stylex.when.ancestor(":focus-visible")]: focus.width },
    outlineStyle: { default: null, [stylex.when.ancestor(":focus-visible")]: "solid" },
    outlineColor: { default: null, [stylex.when.ancestor(":focus-visible")]: color.focusRing },
    outlineOffset: { default: null, [stylex.when.ancestor(":focus-visible")]: local.cellGap },
    zIndex: { default: null, [stylex.when.ancestor(":focus-visible")]: 1 },
  },
  activeHover: {
    outlineWidth: { default: local.hoverRing, [stylex.when.ancestor(":focus-visible")]: focus.width },
    outlineStyle: "solid",
    outlineColor: { default: color.contentPrimary, [stylex.when.ancestor(":focus-visible")]: color.focusRing },
    outlineOffset: local.cellGap,
    zIndex: 1,
  },
  foot: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: space[4],
    marginTop: space["1_5"],
    paddingBlock: 0,
    paddingInline: local.inset,
  },
  readout: {
    flex: `1 1 ${local.readoutMin}`,
    minWidth: 0,
    height: space[5],
    fontSize: text.xs,
    lineHeight: space[5],
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    color: color.contentSecondary,
  },
  count: { fontWeight: "inherit", color: color.contentPrimary },
  legend: {
    display: "flex",
    alignItems: "center",
    gap: local.legendGap,
    height: space[5],
    marginLeft: "auto",
    fontSize: text["2xs"],
    color: color.contentSecondary,
  },
  less: { marginRight: space[1] },
  more: { marginLeft: space[1] },
})

const levelStyle = [styles.level0, styles.level1, styles.level2, styles.level3, styles.level4] as const

const DAY = 86400000
const SWEEP = 520
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" })
const numberFormat = new Intl.NumberFormat("en-US")

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}
/** `YYYY-MM-DD` → whole days since 1970-01-01 (UTC), or null. */
const parseDay = (value: unknown) => {
  const match = typeof value === "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value) : null
  if (!match) return null
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const time = Date.UTC(year, month - 1, day)
  const date = new Date(time)
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? time / DAY : null
}
const weekday = (day: number) => (((day + 4) % 7) + 7) % 7

/** An activity grid: seven rows of days, one column per week, with the busiest days in brand green. */
export function HeatGrid({ data, end, weeks = 26, weekStart = 0, levels, cell = 11, gap = 3, formatDate, unit, label, showMonths = true, className, xstyle, ...props }: HeatGridProps) {
  const weekCount = Math.round(clamp(weeks, 4, 53, 26))
  const size = Math.round(clamp(cell, 6, 24, 11))
  const spacing = Math.round(clamp(gap, 1, 8, 3))
  const [singular, plural] = Array.isArray(unit) && typeof unit[0] === "string" && typeof unit[1] === "string" ? unit : ["contribution", "contributions"]
  const id = `wlkr-heat-grid-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`

  const model = React.useMemo(() => {
    const describe = typeof formatDate === "function" ? formatDate : (date: Date) => dateFormat.format(date)
    const counts = new Map<number, number>()
    let latest: number | null = null
    for (const entry of Array.isArray(data) ? data : []) {
      const day = parseDay(entry?.date)
      if (day === null) continue
      const count = Number(entry?.count)
      counts.set(day, (counts.get(day) ?? 0) + (Number.isFinite(count) && count > 0 ? count : 0))
      latest = latest === null ? day : Math.max(latest, day)
    }
    const last = parseDay(end) ?? latest ?? 0
    const tail = (weekday(last) - (weekStart === 1 ? 1 : 0) + 7) % 7
    const first = last - tail - (weekCount - 1) * 7
    const days = Array.from({ length: (weekCount - 1) * 7 + tail + 1 }, (_, index) => {
      const date = new Date((first + index) * DAY)
      return { count: counts.get(first + index) ?? 0, date, text: describe(date) }
    })
    const busy = days.map(day => day.count).filter(count => count > 0).sort((a, b) => a - b)
    const at = (quantile: number) => busy[Math.min(busy.length - 1, Math.floor(quantile * busy.length))]
    const given = Array.isArray(levels) ? levels.filter(Number.isFinite).sort((a, b) => a - b).slice(0, 4) : []
    const thresholds = given.length ? given : busy.length ? [busy[0], at(0.4), at(0.7), at(0.9)] : []
    const months: { week: number; text: string }[] = []
    for (let index = 0; index < days.length; index++) if (days[index].date.getUTCDate() === 1) months.push({ week: Math.floor(index / 7), text: MONTHS[days[index].date.getUTCMonth()] })
    if (!months.length || months[0].week >= 3) months.unshift({ week: 0, text: MONTHS[days[0].date.getUTCMonth()] })
    return {
      days: days.map(day => ({ ...day, level: day.count > 0 ? thresholds.filter(threshold => day.count >= threshold).length : 0 })),
      months: months.filter(month => month.week <= weekCount - 3),
      total: busy.reduce((sum, count) => sum + count, 0),
    }
  }, [data, end, weekCount, weekStart, levels, formatDate])

  const lastIndex = model.days.length - 1
  const [hover, setHover] = React.useState<number | null>(null)
  const [active, setActive] = React.useState<number | null>(null)
  const [focused, setFocused] = React.useState(false)
  /** Cells are visible from the server render on. The sweep is only armed for a grid that starts out of view in a visible tab, so nothing a visitor can already see is hidden, and no-JS, hidden tabs and grids in view draw at once. */
  const [motion, setMotion] = React.useState<"idle" | "waiting" | "entering">("idle")
  const root = React.useRef<HTMLDivElement>(null)
  const current = Math.min(active ?? lastIndex, lastIndex)
  const shownHover = hover !== null && hover <= lastIndex ? hover : null

  React.useEffect(() => {
    const element = root.current
    if (!element) return
    if (typeof IntersectionObserver === "undefined" || document.visibilityState !== "visible") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const box = element.getBoundingClientRect()
    if (box.height > 0 && box.bottom > 0 && box.top < window.innerHeight) return
    setMotion("waiting")
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      setMotion("entering")
      observer.disconnect()
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const dayAt = (event: React.PointerEvent) => {
    const index = Number((event.target as Element).closest?.("[data-day]")?.getAttribute("data-day"))
    return Number.isInteger(index) && index >= 0 ? index : null
  }
  const amount = (count: number) => `${numberFormat.format(count)} ${count === 1 ? singular : plural}`

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const row = current % 7
    let next: number
    switch (event.key) {
      case "ArrowUp": next = row > 0 ? current - 1 : current; break
      case "ArrowDown": next = row < 6 && current < lastIndex ? current + 1 : current; break
      case "ArrowLeft": next = current >= 7 ? current - 7 : current; break
      case "ArrowRight": next = current + 7; break
      case "PageUp": next = Math.max(row, current - 28); break
      case "PageDown": next = current + 28; break
      case "Home": next = event.ctrlKey ? 0 : row; break
      case "End": next = event.ctrlKey ? lastIndex : (weekCount - 1) * 7 + row; break
      default: return
    }
    event.preventDefault()
    while (next > lastIndex) next -= 7
    setActive(next)
    setHover(null)
    document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }

  const reading = shownHover ?? (focused ? current : null)
  const pitch = size + spacing
  const sx = stylex.props(styles.root, stylex.defaultMarker(), styles.geometry(`${size}px`, `${spacing}px`, `${weekCount * pitch - spacing + 6}px`), xstyle)
  const level = (index: number) => levelStyle[Math.min(4, Math.max(0, model.days[index].level))]
  const ring = (index: number) => {
    const isActive = index === current, isHover = index === shownHover
    return isActive && isHover ? styles.activeHover : isActive ? styles.active : isHover ? styles.hover : null
  }
  return (
    <div {...props} ref={root} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div
        {...stylex.props(styles.scroll, stylex.defaultMarker())}
        role="grid"
        aria-label={label}
        aria-activedescendant={`${id}-${current}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onPointerOver={event => { const index = dayAt(event); if (index !== null) setHover(index) }}
        onPointerDown={event => { const index = dayAt(event); if (index !== null) { setActive(index); setHover(index) } }}
        onPointerLeave={event => { if (event.pointerType !== "touch") setHover(null) }}
      >
        <div {...stylex.props(styles.plane)}>
          {showMonths && (
            <div {...stylex.props(styles.months)} aria-hidden="true">
              {model.months.map(month => <span key={month.week} {...stylex.props(styles.month, styles.monthAt(`${month.week * pitch}px`))}>{month.text}</span>)}
            </div>
          )}
          {Array.from({ length: 7 }, (_, row) => (
            <div key={row} {...stylex.props(styles.row)} role="row">
              {Array.from({ length: weekCount }, (_, week) => week * 7 + row).filter(index => index <= lastIndex).map(index => (
                <div
                  key={index}
                  id={`${id}-${index}`}
                  role="gridcell"
                  aria-label={`${amount(model.days[index].count)} on ${model.days[index].text}`}
                  {...stylex.props(
                    styles.cell,
                    level(index),
                    motion === "waiting" && styles.waiting,
                    motion === "entering" && styles.entering,
                    motion === "entering" && styles.delay(`${Math.round(((Math.floor(index / 7) + row) / (weekCount + 5)) * SWEEP)}ms`),
                    ring(index),
                  )}
                  data-day={index}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div {...stylex.props(styles.foot)} aria-hidden="true">
        <div {...stylex.props(styles.readout)}>
          {reading === null
            ? <><b {...stylex.props(styles.count)}>{numberFormat.format(model.total)}</b> {model.total === 1 ? singular : plural} in the last {weekCount} weeks</>
            : <><b {...stylex.props(styles.count)}>{numberFormat.format(model.days[reading].count)}</b> {model.days[reading].count === 1 ? singular : plural} on {model.days[reading].text}</>}
        </div>
        <div {...stylex.props(styles.legend)}>
          <span {...stylex.props(styles.less)}>Less</span>
          {[0, 1, 2, 3, 4].map(step => <span key={step} {...stylex.props(styles.cell, styles.swatch, levelStyle[step])} />)}
          <span {...stylex.props(styles.more)}>More</span>
        </div>
      </div>
    </div>
  )
}
