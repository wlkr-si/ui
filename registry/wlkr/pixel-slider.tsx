"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"

export type PixelSliderProps = Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange" | "children" | "style"> & {
  /** Controlled value. Pair with `onValueChange`. */
  value?: number
  onValueChange?: (value: number) => void
  /** Uncontrolled starting value. */
  defaultValue?: number
  /** Fires when a drag or a key press ends, with the settled value. */
  onValueCommit?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Grid width in cells, 8–120. */
  columns?: number
  /** Track height in cells, 1–6. The thumb stands one cell taller above and below. */
  rows?: number
  /** Accessible name for the slider. */
  label: string
  /** Shows a right-aligned value with a fixed width. */
  showValue?: boolean
  /** Formats the shown value and the value read to screen readers. */
  formatValue?: (value: number) => string
  disabled?: boolean
  /** Where the slider sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only PixelSlider has. It is not a system component: its colours still read the shadcn theme names
 *  with fallbacks, and valid-styles reads a colour only from a string or template literal. */
const local = {
  ink: "var(--foreground, currentColor)",
  off: "var(--border, #dedede)",
  muted: "var(--muted-foreground, #696969)",
  brand: "var(--brand, #33f282)",
  ring: "var(--ring, currentColor)",
  gap: "12px",
  /** The hit area is at least 44px tall, larger than the drawing. */
  hit: "44px",
  ringWidth: "2px",
  ringGap: "4px",
  faded: 0.5,
  preview: 0.45,
  valueSize: "12px",
  /** The invisible thumb is one column wide, so a press lands on the column under the pointer. */
  thumb: "calc(100cqi / var(--wlkr-pixel-slider-columns))",
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: local.gap, width: "100%", minWidth: 0, color: `${local.ink}` },
  columns: (columns: string) => ({ "--wlkr-pixel-slider-columns": columns }),
  disabled: { opacity: local.faded },
  /** The ring shows around the drawing while the range input inside it has keyboard focus. Browsers without
   *  :has() show it whenever focus is inside. */
  track: {
    position: "relative",
    flex: "1 1 auto",
    display: "flex",
    alignItems: "center",
    minWidth: 0,
    minHeight: local.hit,
    containerType: "inline-size",
    outlineWidth: { default: null, ":has(:focus-visible)": local.ringWidth, "@supports not selector(:has(*))": { default: null, ":focus-within": local.ringWidth } },
    outlineStyle: { default: null, ":has(:focus-visible)": "solid", "@supports not selector(:has(*))": { default: null, ":focus-within": "solid" } },
    outlineColor: { default: null, ":has(:focus-visible)": `${local.ring}`, "@supports not selector(:has(*))": { default: null, ":focus-within": `${local.ring}` } },
    outlineOffset: { default: null, ":has(:focus-visible)": local.ringGap, "@supports not selector(:has(*))": { default: null, ":focus-within": local.ringGap } },
  },
  grid: { display: "block", width: "100%", height: "auto", overflow: "visible" },
  aspect: (ratio: string) => ({ aspectRatio: ratio }),
  off: { fill: `${local.off}` },
  preview: { fill: `${local.muted}`, opacity: local.preview },
  ink: { fill: "currentColor" },
  brand: { fill: `${local.brand}` },
  input: {
    position: "absolute",
    left: 0,
    top: "50%",
    width: "100%",
    height: `max(100%, ${local.hit})`,
    margin: 0,
    padding: 0,
    transform: "translateY(-50%)",
    opacity: 0,
    cursor: { default: "pointer", ":disabled": "default" },
    appearance: "none",
    backgroundColor: "transparent",
    backgroundImage: "none",
    touchAction: "pan-y",
    "::-webkit-slider-thumb": { appearance: "none", width: local.thumb, height: local.hit, borderWidth: 0, borderStyle: "none" },
    "::-moz-range-thumb": { width: local.thumb, height: local.hit, borderWidth: 0, borderStyle: "none", borderRadius: 0 },
  },
  value: {
    flex: "none",
    display: "inline-grid",
    fontSize: local.valueSize,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum"',
    color: `${local.muted}`,
  },
  /** The longest possible value holds the width; the current one sits over it, right-aligned. */
  valueText: { gridArea: "1 / 1", justifySelf: "end", whiteSpace: "nowrap" },
  reserve: { visibility: "hidden" },
})

/** 4×4 ordered-dither thresholds, normalised to 0–1. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(step => (step + 0.5) / 16)
const FRONT = 4
const INSET = 0.09
const CELL = 0.82
const EASE_MS = 40
const COMMIT_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"])

const finite = (input: unknown, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : number
}
const cell = (column: number, row: number) => `M${column + INSET} ${row + INSET}h${CELL}v${CELL}h-${CELL}z`
const threshold = (column: number, row: number) => BAYER[(((row % 4) + 4) % 4) * 4 + (column % 4)]
const plain = (value: number) => String(value)

const subscribeMotion = (notify: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", notify)
  return () => media.removeEventListener("change", notify)
}

/** A slider drawn in pixels: a dithered fill and one green thumb column, over a real range input. */
export function PixelSlider({ value, onValueChange, defaultValue = 50, onValueCommit, min = 0, max = 100, step = 1, columns = 40, rows = 3, label, showValue = false, formatValue = plain, disabled = false, className, xstyle, ...props }: PixelSliderProps) {
  const low = finite(min, 0)
  const top = finite(max, 100)
  const high = top > low ? top : low + 1
  const rawStep = finite(step, 1)
  const increment = Math.min(high - low, rawStep > 0 ? rawStep : 1)
  const columnCount = Math.round(Math.min(120, Math.max(8, finite(columns, 40))))
  const rowCount = Math.round(Math.min(6, Math.max(1, finite(rows, 3))))
  const snap = (input: unknown) => {
    const clamped = Math.min(high, Math.max(low, finite(input, low)))
    return Math.min(high, Number((low + Math.round((clamped - low) / increment) * increment).toFixed(10)))
  }

  const [internal, setInternal] = React.useState(() => snap(defaultValue))
  const current = snap(value !== undefined ? value : internal)
  const fraction = (current - low) / (high - low)
  const reduced = React.useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false)
  const [dragging, setDragging] = React.useState(false)
  const [hover, setHover] = React.useState<number | null>(null)
  const [eased, setEased] = React.useState(fraction)
  const easedRef = React.useRef(fraction)
  const input = React.useRef<HTMLInputElement>(null)
  const press = React.useRef<{ changes: number } | null>(null)
  const commitRef = React.useRef(onValueCommit)

  React.useEffect(() => { commitRef.current = onValueCommit })

  React.useEffect(() => {
    const end = () => {
      const ended = press.current
      if (!ended) return
      press.current = null
      setDragging(false)
      const element = input.current
      if (element && ended.changes > 0) commitRef.current?.(element.valueAsNumber)
    }
    window.addEventListener("pointerup", end)
    window.addEventListener("pointercancel", end)
    return () => { window.removeEventListener("pointerup", end); window.removeEventListener("pointercancel", end) }
  }, [])

  React.useEffect(() => {
    if (reduced) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - last)
      last = now
      let next = dragging ? fraction : easedRef.current + (fraction - easedRef.current) * (1 - Math.exp(-elapsed / EASE_MS))
      if (Math.abs(fraction - next) < 0.0005) next = fraction
      easedRef.current = next
      setEased(next)
      if (next !== fraction) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [fraction, dragging, reduced])

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const next = snap(event.currentTarget.valueAsNumber)
    if (press.current && ++press.current.changes > 1 && !dragging) setDragging(true)
    if (value === undefined) setInternal(next)
    if (next !== current) onValueChange?.(next)
  }

  function handleHover(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || disabled) return
    const rect = event.currentTarget.getBoundingClientRect()
    const column = Math.floor(((event.clientX - rect.left) / rect.width) * columnCount)
    setHover(column >= 0 && column < columnCount ? column : null)
  }

  const position = (reduced || dragging ? fraction : eased) * (columnCount - 1)
  const thumb = Math.round(position)
  const off = React.useMemo(() => {
    let path = ""
    for (let column = 0; column < columnCount; column++) for (let row = 0; row < rowCount; row++) path += cell(column, row)
    return path
  }, [columnCount, rowCount])
  let ink = ""
  let brand = ""
  for (let column = 0; column < thumb; column++) {
    const coverage = (position - column) / FRONT
    for (let row = 0; row < rowCount; row++) if (threshold(column, row) < coverage) ink += cell(column, row)
  }
  for (let row = -1; row <= rowCount; row++) brand += cell(thumb, row)
  let preview = ""
  if (hover !== null && hover !== thumb && !dragging) for (let row = 0; row < rowCount; row++) preview += cell(hover, row)

  const formatted = formatValue(current)
  const longest = [formatValue(low), formatValue(high)].reduce((a, b) => (b.length > a.length ? b : a), formatted)

  const sx = stylex.props(styles.root, styles.columns(String(columnCount)), disabled && styles.disabled, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div {...stylex.props(styles.track)} onPointerMove={handleHover} onPointerLeave={() => setHover(null)}>
        <svg {...stylex.props(styles.grid, styles.aspect(`${columnCount} / ${rowCount + 2}`))} viewBox={`0 -1 ${columnCount} ${rowCount + 2}`} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <path {...stylex.props(styles.off)} d={off} />
          <path {...stylex.props(styles.preview)} d={preview} />
          <path {...stylex.props(styles.ink)} d={ink} />
          <path {...stylex.props(styles.brand)} d={brand} />
        </svg>
        <input
          ref={input}
          type="range"
          {...stylex.props(styles.input)}
          aria-label={label}
          aria-valuetext={formatValue === plain ? undefined : formatted}
          min={low}
          max={high}
          step={increment}
          value={current}
          disabled={disabled}
          onChange={handleChange}
          onPointerDown={() => { press.current = { changes: 0 } }}
          onKeyUp={event => { if (COMMIT_KEYS.has(event.key)) onValueCommit?.(current) }}
        />
      </div>
      {showValue && <span {...stylex.props(styles.value)} aria-hidden="true"><span {...stylex.props(styles.valueText, styles.reserve)}>{longest}</span><span {...stylex.props(styles.valueText)}>{formatted}</span></span>}
    </div>
  )
}
