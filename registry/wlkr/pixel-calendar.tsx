"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, space, text } from "./tokens.stylex"

export type PixelCalendarProps = Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange" | "style"> & {
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | null) => void
  /** Any date inside the month to show. */
  month?: Date
  defaultMonth?: Date
  onMonthChange?: (month: Date) => void
  min?: Date
  max?: Date
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1
  locale?: string
  /** Marks this day as today. Without it, today is read on the client after mount. */
  today?: Date
  /** Where the calendar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Day = { y: number; m: number; d: number }

const toDay = (date: Date): Day => ({ y: date.getFullYear(), m: date.getMonth(), d: date.getDate() })
const make = (y: number, m: number, d: number) => { const out = new Date(y, m, d); out.setHours(12, 0, 0, 0); return out }
const key = (day: Day) => day.y * 10000 + day.m * 100 + day.d
const keyOf = (date: Date | null | undefined) => (date ? key(toDay(date)) : null)
const addDays = (date: Date, n: number) => make(date.getFullYear(), date.getMonth(), date.getDate() + n)
const addMonths = (date: Date, n: number) => {
  const y = date.getFullYear(), m = date.getMonth() + n
  const last = new Date(y, m + 1, 0).getDate()
  return make(y, m, Math.min(date.getDate(), last))
}
const sameMonth = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()

const noop = () => () => {}
const todayKey = () => key(toDay(new Date()))
const serverToday = () => null

/** Effects only PixelCalendar has. Everything else comes from the tokens. */
const local = {
  maxWidth: "320px",
  /** The app's mono face when it sets one, else the system's. */
  mono: "var(--font-mono, ui-monospace, monospace)",
  tracking: ".12em",
  step: "32px",
  arrow: "10px",
  stepFaded: 0.35,
  /** Hovered days take a tenth of the ink. */
  hover: "10%",
  outsideFaded: 0.6,
  blockedFaded: 0.3,
  todayInset: "3px",
  todayDot: "4px",
  shift: "120ms",
  shiftSteps: "steps(2, end)",
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    flexDirection: "column",
    gap: space[3],
    width: "100%",
    maxWidth: local.maxWidth,
    minWidth: 0,
    color: color.contentPrimary,
  },
  head: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: space[2] },
  title: {
    // valid-styles reads a font family only from a string or template literal.
    fontFamily: `${local.mono}`,
    fontSize: text.xs,
    letterSpacing: local.tracking,
    textTransform: "uppercase",
    fontVariantNumeric: "tabular-nums",
  },
  nav: { display: "flex", gap: space[1] },
  step: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: local.step,
    height: local.step,
    padding: 0,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    borderRadius: 0,
    backgroundColor: "transparent",
    color: "inherit",
    cursor: "pointer",
  },
  stepLive: {
    backgroundColor: { default: "transparent", ":hover": color.contentPrimary },
    color: { default: "inherit", ":hover": color.surfacePage },
  },
  stepBlocked: { opacity: local.stepFaded, cursor: "default" },
  arrow: { width: local.arrow, height: local.arrow, shapeRendering: "crispEdges" },
  flip: { transform: "scaleX(-1)" },
  grid: { display: "flex", flexDirection: "column", gap: space["0_5"] },
  row: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: space["0_5"] },
  weekday: {
    fontFamily: `${local.mono}`,
    fontSize: text["2xs"],
    textAlign: "center",
    color: color.contentSecondary,
    paddingBlock: space[1],
    paddingInline: 0,
  },
  cell: { display: "flex" },
  day: {
    position: "relative",
    width: "100%",
    aspectRatio: 1,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: "transparent",
    color: "inherit",
    font: "inherit",
    fontSize: text.sm,
    fontVariantNumeric: "tabular-nums",
    cursor: "pointer",
    transitionProperty: { default: "background-color, color", [media.reducedMotion]: "none" },
    transitionDuration: local.shift,
    // valid-styles reads a timing function only from a string or template literal.
    transitionTimingFunction: `${local.shiftSteps}`,
  },
  dayLive: { backgroundColor: { default: "transparent", ":hover": `color-mix(in srgb, ${color.contentPrimary} ${local.hover}, transparent)` } },
  outside: { color: color.contentSecondary, opacity: local.outsideFaded },
  blocked: { opacity: local.blockedFaded, cursor: "default", textDecorationLine: "line-through" },
  selected: { backgroundColor: color.contentPrimary, color: color.surfacePage, opacity: 1 },
  /** Today wears one green pixel in its top corner. */
  today: {
    "::after": {
      content: "''",
      position: "absolute",
      top: local.todayInset,
      right: local.todayInset,
      width: local.todayDot,
      height: local.todayDot,
      backgroundColor: color.brand,
    },
  },
  ring: {
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.brand },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    zIndex: { default: null, ":focus-visible": 1 },
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 5 5" aria-hidden="true" {...stylex.props(styles.arrow, flip && styles.flip)}>
    <path fill="currentColor" d="M3 0h1v1H3zM2 1h1v1H2zM1 2h1v1H1zM2 3h1v1H2zM3 4h1v1H3z" />
  </svg>
)

/** A one-month date picker on a square grid. The chosen day is a solid block; today wears a green pixel. */
export function PixelCalendar({
  value, defaultValue = null, onValueChange, month, defaultMonth, onMonthChange, min, max,
  weekStartsOn = 1, locale = "en-GB", today, className, xstyle, ...props
}: PixelCalendarProps) {
  const id = React.useId()
  const [innerValue, setInnerValue] = React.useState<Date | null>(defaultValue)
  const selected = value !== undefined ? value : innerValue
  const [innerMonth, setInnerMonth] = React.useState<Date>(() => {
    const base = defaultMonth ?? defaultValue ?? today ?? make(2026, 0, 1)
    return make(base.getFullYear(), base.getMonth(), 1)
  })
  const shownSource = month ?? innerMonth
  const shown = make(shownSource.getFullYear(), shownSource.getMonth(), 1)
  const [focused, setFocused] = React.useState<Date | null>(null)
  const clientToday = React.useSyncExternalStore(noop, todayKey, serverToday)
  const todayK = today ? keyOf(today) : clientToday
  const gridRef = React.useRef<HTMLDivElement>(null)
  const pendingFocus = React.useRef(false)

  const minK = keyOf(min), maxK = keyOf(max)
  const isDisabled = (date: Date) => { const k = keyOf(date)!; return (minK !== null && k < minK) || (maxK !== null && k > maxK) }
  const clamp = (date: Date) => (min && minK !== null && keyOf(date)! < minK ? make(min.getFullYear(), min.getMonth(), min.getDate()) : max && maxK !== null && keyOf(date)! > maxK ? make(max.getFullYear(), max.getMonth(), max.getDate()) : date)

  const todayDate = todayK !== null ? make(Math.floor(todayK / 10000), Math.floor(todayK / 100) % 100, todayK % 100) : null
  const active = [focused, selected, todayDate].find(d => d && sameMonth(d, shown)) ?? shown

  const setMonth = (next: Date) => {
    const first = make(next.getFullYear(), next.getMonth(), 1)
    if (month === undefined) setInnerMonth(first)
    onMonthChange?.(first)
  }
  const select = (date: Date) => {
    if (isDisabled(date)) return
    if (value === undefined) setInnerValue(date)
    onValueChange?.(date)
    setFocused(date)
    if (!sameMonth(date, shown)) setMonth(date)
  }
  const moveTo = (date: Date) => {
    const next = clamp(date)
    setFocused(next)
    if (!sameMonth(next, shown)) setMonth(next)
    pendingFocus.current = true
  }

  React.useEffect(() => {
    if (!pendingFocus.current) return
    pendingFocus.current = false
    gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus()
  })

  const onKeyDown = (event: React.KeyboardEvent, date: Date) => {
    const offset = (date.getDay() - weekStartsOn + 7) % 7
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(date, -1), ArrowRight: () => addDays(date, 1),
      ArrowUp: () => addDays(date, -7), ArrowDown: () => addDays(date, 7),
      PageUp: () => addMonths(date, event.shiftKey ? -12 : -1), PageDown: () => addMonths(date, event.shiftKey ? 12 : 1),
      Home: () => addDays(date, -offset), End: () => addDays(date, 6 - offset),
    }
    if (moves[event.key]) { event.preventDefault(); moveTo(moves[event.key]()) }
    else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(date) }
  }

  const lead = (shown.getDay() - weekStartsOn + 7) % 7
  const start = addDays(shown, -lead)
  const daysInMonth = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate()
  const weeks = Math.ceil((lead + daysInMonth) / 7)
  const rows = Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)))
  const weekdays = rows[0].map(d => ({
    short: d.toLocaleDateString(locale, { weekday: "narrow" }),
    long: d.toLocaleDateString(locale, { weekday: "long" }),
  }))
  const title = shown.toLocaleDateString(locale, { month: "long", year: "numeric" })
  const prevMonthEnd = make(shown.getFullYear(), shown.getMonth(), 0)
  const nextMonthStart = make(shown.getFullYear(), shown.getMonth() + 1, 1)
  const selectedK = keyOf(selected), activeK = keyOf(active)
  const prevBlocked = minK !== null && keyOf(prevMonthEnd)! < minK
  const nextBlocked = maxK !== null && keyOf(nextMonthStart)! > maxK
  const stepStyle = (blocked: boolean) => stylex.props(styles.step, blocked ? styles.stepBlocked : styles.stepLive, styles.ring)

  return (
    <div {...props} {...withClass(stylex.props(styles.root, xstyle), className)}>
      <div {...stylex.props(styles.head)}>
        <span id={`${id}-title`} {...stylex.props(styles.title)} aria-live="polite">{title}</span>
        <div {...stylex.props(styles.nav)}>
          <button type="button" {...stepStyle(prevBlocked)} aria-label="Previous month"
            disabled={prevBlocked} onClick={() => { setFocused(null); setMonth(addMonths(shown, -1)) }}>
            <Arrow />
          </button>
          <button type="button" {...stepStyle(nextBlocked)} aria-label="Next month"
            disabled={nextBlocked} onClick={() => { setFocused(null); setMonth(addMonths(shown, 1)) }}>
            <Arrow flip />
          </button>
        </div>
      </div>
      <div ref={gridRef} role="grid" aria-labelledby={`${id}-title`} {...stylex.props(styles.grid)}>
        <div role="row" {...stylex.props(styles.row)}>
          {weekdays.map(w => (
            <span key={w.long} role="columnheader" aria-label={w.long} {...stylex.props(styles.weekday)}>{w.short}</span>
          ))}
        </div>
        {rows.map(row => (
          <div key={keyOf(row[0])} role="row" {...stylex.props(styles.row)}>
            {row.map(date => {
              const k = keyOf(date)!
              const disabled = isDisabled(date)
              const isSelected = k === selectedK
              const isToday = k === todayK
              return (
                <div key={k} role="gridcell" aria-selected={isSelected} {...stylex.props(styles.cell)}>
                  <button
                    type="button"
                    {...stylex.props(
                      styles.day,
                      !disabled && styles.dayLive,
                      !sameMonth(date, shown) && styles.outside,
                      disabled && styles.blocked,
                      isSelected && styles.selected,
                      isToday && styles.today,
                      styles.ring,
                    )}
                    tabIndex={k === activeK ? 0 : -1}
                    aria-label={date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    aria-disabled={disabled || undefined}
                    aria-current={isToday ? "date" : undefined}
                    onClick={() => select(date)}
                    onKeyDown={event => onKeyDown(event, date)}
                  >
                    {date.getDate()}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
