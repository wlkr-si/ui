"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, space, text, weight } from "./tokens.stylex"

type Unit = "days" | "hours" | "minutes" | "seconds"

export type CountdownProps = Omit<React.ComponentProps<"div">, "children" | "role" | "style"> & {
  /** Target time: a Date, epoch milliseconds, or any string `Date.parse` accepts. */
  to: Date | number | string
  /** Units to show, largest first. The largest shown unit absorbs overflow. */
  units?: Unit[]
  labels?: Partial<Record<Unit, string>>
  /** Called once when the countdown reaches zero. */
  onComplete?: () => void
  /** Shown in place of the wheels once finished. By default the zeros stay. */
  completed?: React.ReactNode
  /** A quiet two-square colon between units. */
  separator?: boolean
  /** Where the countdown sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Countdown has. Everything else comes from the tokens. Digits are sized in em, so they follow the root's font size. */
const local = {
  unitGap: ".2em",
  /** Without the colon, units sit further apart. */
  wideGap: ".45em",
  face: "1em",
  dot: "max(2px, .09em)",
  labelLeading: 1.3,
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "flex-start",
    gap: local.unitGap,
    lineHeight: 1,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: "\"tnum\"",
  },
  wide: { gap: local.wideGap },
  unit: { display: "inline-flex", flexDirection: "column", alignItems: "flex-start" },
  digits: { display: "inline-flex", height: local.face },
  /** One digit's window; its strip, or the placeholder's ghost and dash, share the one grid cell. */
  cell: {
    display: "grid",
    height: local.face,
    overflow: "hidden",
    userSelect: "none",
    // eslint-disable-next-line @stylexjs/valid-styles -- Safari still reads the prefixed name
    WebkitUserSelect: "none",
  },
  strip: { gridArea: "1 / 1" },
  /** The strip rests on its digit; the roll animates from here. */
  stripAt: (offset: string) => ({ transform: `translateY(${offset})` }),
  face: { display: "block", height: local.face, lineHeight: local.face },
  ghost: { gridArea: "1 / 1", display: "block", height: local.face, lineHeight: local.face, visibility: "hidden" },
  dash: { gridArea: "1 / 1", justifySelf: "center", lineHeight: local.face, color: color.contentSecondary },
  label: {
    display: "block",
    marginTop: space[2],
    fontSize: text.xs,
    lineHeight: local.labelLeading,
    fontWeight: weight.regular,
    letterSpacing: 0,
    color: color.contentSecondary,
  },
  colon: { display: "inline-flex", flexDirection: "column", justifyContent: "center", gap: local.unitGap, height: local.face },
  dot: { display: "block", width: local.dot, height: local.dot, backgroundColor: color.contentSecondary },
  sr: { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})
const UNITS: Unit[] = ["days", "hours", "minutes", "seconds"]
const SECONDS: Record<Unit, number> = { days: 86400, hours: 3600, minutes: 60, seconds: 1 }
const LABELS: Record<Unit, string> = { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" }
const SPOKEN: Record<Unit, [string, string]> = { days: ["day", "days"], hours: ["hour", "hours"], minutes: ["minute", "minutes"], seconds: ["second", "seconds"] }
const ROLL = 450

/** One wall-clock ticker shared by every Countdown on the page. It runs only while one is mounted and the tab is visible. */
let now: number | null = null
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()
function schedule() {
  clearTimeout(timer)
  if (listeners.size && document.visibilityState === "visible") timer = setTimeout(tick, 1000 - (Date.now() % 1000))
}
function tick() {
  now = Date.now()
  listeners.forEach(listener => listener())
  schedule()
}
function onVisibility() {
  if (document.visibilityState === "visible") tick()
  else clearTimeout(timer)
}
function subscribeClock(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", onVisibility)
    now = Date.now()
    schedule()
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size) return
    clearTimeout(timer)
    document.removeEventListener("visibilitychange", onVisibility)
    now = null
  }
}
const subscribeNothing = () => () => {}
const readClock = () => now
const readNothing = () => null

function toTime(input: unknown) {
  const time = input instanceof Date ? input.getTime() : typeof input === "number" ? input : typeof input === "string" && input.trim() ? Date.parse(input) : NaN
  return Number.isFinite(time) ? time : null
}

function split(total: number, units: Unit[]) {
  let rest = total
  return units.map(unit => {
    const value = Math.floor(rest / SECONDS[unit])
    rest -= value * SECONDS[unit]
    return value
  })
}

/** Minute resolution, so assistive tech never has a reason to speak every second. */
function speak(total: number, units: Unit[], labels?: Partial<Record<Unit, string>>) {
  const spoken = units.filter(unit => unit !== "seconds")
  const list: Unit[] = spoken.length ? spoken : ["minutes"]
  const values = split(Math.floor(total / 60) * 60, list)
  const found = values.findIndex(value => value > 0)
  const start = found < 0 ? list.length - 1 : found
  return list.slice(start).map((unit, index) => {
    const value = values[start + index]
    return `${value} ${labels?.[unit] ?? SPOKEN[unit][value === 1 ? 0 : 1]}`
  }).join(", ")
}

function Wheel({ digit, faces, roll }: { digit: number; faces: number; roll: boolean }) {
  const strip = React.useRef<HTMLSpanElement>(null)
  const shown = React.useRef(digit)
  React.useLayoutEffect(() => {
    const from = shown.current
    shown.current = digit
    const element = strip.current
    if (!element || from === digit || !roll || typeof element.animate !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const distance = (from - digit + faces) % faces
    const animation = element.animate([{ transform: `translateY(${-(digit + distance)}em)` }, { transform: `translateY(${-digit}em)` }], { duration: ROLL, easing: "cubic-bezier(.2,.7,.2,1)" })
    return () => animation.cancel()
  }, [digit, faces, roll])
  return <span {...stylex.props(styles.cell)}><span ref={strip} {...stylex.props(styles.strip, styles.stripAt(`${-digit}em`))}>{Array.from({ length: faces * 2 }, (_, index) => <span key={index} {...stylex.props(styles.face)}>{index % faces}</span>)}</span></span>
}

/** Time left, on rolling digit wheels. Renders en dashes until mounted, then ticks once a second on the wall clock. */
export function Countdown({ to, units, labels, onComplete, completed, separator = true, className, xstyle, "aria-label": ariaLabel = "Time remaining", ...props }: CountdownProps) {
  const time = toTime(to)
  const clock = React.useSyncExternalStore(time === null ? subscribeNothing : subscribeClock, time === null ? readNothing : readClock, readNothing)
  const total = time === null || clock === null ? null : Math.max(0, Math.ceil((time - clock) / 1000))
  const picked = UNITS.filter(unit => Array.isArray(units) && units.includes(unit))
  const shown = picked.length ? picked : UNITS
  const values = total === null ? null : split(total, shown)
  const done = total === 0

  // A normal one-second tick rolls; a jump (new target, tab resumed) switches straight to the right time.
  const [seen, setSeen] = React.useState<{ total: number | null; roll: boolean }>({ total, roll: false })
  if (seen.total !== total) setSeen({ total, roll: seen.total !== null && total !== null && seen.total - total === 1 })
  // The largest unit keeps the widest width it has needed for this target, so it never shrinks mid-count.
  const key = `${time}|${shown.join()}`
  const needed = values ? Math.max(2, String(values[0]).length) : 2
  const [reserve, setReserve] = React.useState({ key, digits: needed })
  if (reserve.key !== key || needed > reserve.digits) setReserve({ key, digits: needed })
  const widest = reserve.key === key ? Math.max(reserve.digits, needed) : needed

  const latest = React.useRef(onComplete)
  const fired = React.useRef<number | null>(null)
  React.useEffect(() => { latest.current = onComplete })
  React.useEffect(() => {
    if (!done || time === null || fired.current === time) return
    fired.current = time
    latest.current?.()
  }, [done, time])

  const finished = done && completed != null
  const sx = stylex.props(styles.root, !separator && styles.wide, xstyle)
  return (
    <div {...props} {...sx} role="timer" aria-label={ariaLabel} aria-live="off" className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-separator={separator}>
      {finished ? completed : <>
        <span {...stylex.props(styles.sr)}>{total === null ? "" : speak(total, shown, labels)}</span>
        {shown.map((unit, index) => {
          const max = index === 0 ? Infinity : SECONDS[shown[index - 1]] / SECONDS[unit] - 1
          const digits = index === 0 ? widest : Math.max(2, String(max).length)
          const text = values ? String(values[index]).padStart(digits, "0") : null
          return <React.Fragment key={unit}>
            {separator && index > 0 && <span {...stylex.props(styles.colon)} aria-hidden="true"><span {...stylex.props(styles.dot)} /><span {...stylex.props(styles.dot)} /></span>}
            <span {...stylex.props(styles.unit)} aria-hidden="true">
              <span {...stylex.props(styles.digits)}>
                {Array.from({ length: digits }, (_, place) => {
                  const fromRight = digits - 1 - place
                  if (!text) return <span key={fromRight} {...stylex.props(styles.cell)}><span {...stylex.props(styles.ghost)}>0</span><span {...stylex.props(styles.dash)}>–</span></span>
                  const faces = fromRight === digits - 1 && max !== Infinity ? Math.floor(max / 10 ** fromRight) + 1 : 10
                  return <Wheel key={fromRight} digit={Number(text[place])} faces={faces} roll={seen.roll} />
                })}
              </span>
              <span {...stylex.props(styles.label)}>{labels?.[unit] ?? LABELS[unit]}</span>
            </span>
          </React.Fragment>
        })}
      </>}
    </div>
  )
}
