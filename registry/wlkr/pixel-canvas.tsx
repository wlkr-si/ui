"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

type Pixel = 0 | 1 | 2

export type PixelCanvasProps = Omit<React.ComponentPropsWithoutRef<"div">, "defaultValue" | "onChange" | "style"> & {
  /** Controlled pixels, row by row: 0 empty, 1 ink, 2 brand. Length cols * rows. */
  value?: number[]
  defaultValue?: number[]
  onValueChange?: (value: number[]) => void
  cols?: number
  rows?: number
  readOnly?: boolean
  "aria-label"?: string
  /** Where the canvas sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Turns rows of text into pixels: "." empty, "#" ink, "+" brand. */
export function pixelsFromRows(rows: string[]): number[] {
  const out: number[] = []
  for (const row of rows) for (const ch of row) out.push(ch === "#" ? 1 : ch === "+" ? 2 : 0)
  return out
}

const INKS: { value: Pixel; name: string }[] = [
  { value: 1, name: "Ink" },
  { value: 2, name: "Green" },
  { value: 0, name: "Erase" },
]
const NAMES = ["empty", "ink", "green"]

/** Values only Pixel canvas has. Its colours follow the app's shadcn names (ink is var(--foreground), paper var(--background),
 *  rules var(--border) and the accent var(--brand)), with plain fallbacks so it works without a theme. */
const local = {
  /** The erase swatch's checker colour. */
  muted: "var(--muted-foreground, #6b6b6b)",
  maxWidth: "min(100%, 320px)",
  gap: "12px",
  barGap: "8px",
  toolGap: "6px",
  line: "1px",
  ring: "2px",
  swatch: "24px",
  chip: "12px",
  buttonH: "28px",
  buttonPx: "10px",
  buttonText: "12px",
  buttonLine: "26px",
  /** Cells change colour in two hard steps. */
  step: "120ms",
}

const styles = stylex.create({
  /** Cells, inks and actions start from nothing, as `all: unset` did: no native button look, inherited text. */
  reset: {
    appearance: "none",
    margin: 0,
    padding: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: 0,
    backgroundColor: "transparent",
    color: "inherit",
    fontFamily: "inherit",
    fontSize: "inherit",
    fontWeight: "inherit",
    fontStyle: "inherit",
    lineHeight: "inherit",
    letterSpacing: "inherit",
    textAlign: "inherit",
    textTransform: "inherit",
    touchAction: "auto",
    transitionProperty: "all",
    transitionDuration: "0s",
  },
  root: { display: "inline-flex", flexDirection: "column", gap: local.gap, width: local.maxWidth, color: "var(--foreground, currentColor)" },
  grid: {
    display: "grid",
    gap: local.line,
    width: "100%",
    backgroundColor: "var(--border, currentColor)",
    borderWidth: local.line,
    borderStyle: "solid",
    borderColor: "var(--border, currentColor)",
    touchAction: "none",
    userSelect: "none",
  },
  columns: (columns: string) => ({ gridTemplateColumns: columns }),
  cell: {
    boxSizing: "border-box",
    display: "block",
    width: "100%",
    height: "100%",
    aspectRatio: 1,
    backgroundColor: "var(--background, #fff)",
    cursor: "crosshair",
    transitionProperty: { default: "background-color", [media.reducedMotion]: "none" },
    transitionDuration: local.step,
    transitionTimingFunction: "steps(2, end)",
    position: { default: null, ":focus-visible": "relative" },
    zIndex: { default: null, ":focus-visible": 1 },
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: 0, ":focus-visible": local.ring },
  },
  cellInk: { backgroundColor: "var(--foreground, currentColor)" },
  cellBrand: { backgroundColor: "var(--brand, #33f282)" },
  cellReadOnly: { cursor: "default" },
  bar: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: local.barGap, flexWrap: "wrap" },
  tools: { display: "flex", gap: local.toolGap },
  ink: {
    boxSizing: "border-box",
    width: local.swatch,
    height: local.swatch,
    borderWidth: local.line,
    borderStyle: "solid",
    borderColor: "var(--border, currentColor)",
    borderRadius: 0,
    cursor: "pointer",
    display: "grid",
    placeItems: "center",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: 0, ":focus-visible": local.ring },
    "::after": { content: "''", width: local.chip, height: local.chip },
  },
  inkPressed: { borderWidth: local.ring, borderColor: "var(--brand, #33f282)" },
  /** The swatch inside each ink button: ink, green, or a checker for erase. */
  swatchInk: { "::after": { backgroundColor: "var(--foreground, currentColor)" } },
  swatchBrand: { "::after": { backgroundColor: "var(--brand, #33f282)" } },
  swatchErase: {
    "::after": {
      backgroundImage: `repeating-conic-gradient(${local.muted} 0 25%, transparent 0 50%)`,
      backgroundPosition: "0 0",
      backgroundSize: "4px 4px",
    },
  },
  button: {
    boxSizing: "border-box",
    height: local.buttonH,
    paddingBlock: 0,
    paddingInline: local.buttonPx,
    borderWidth: local.line,
    borderStyle: "solid",
    borderColor: "var(--border, currentColor)",
    borderRadius: 0,
    fontFamily: "var(--font-mono, ui-monospace, monospace)",
    fontSize: local.buttonText,
    lineHeight: local.buttonLine,
    cursor: "pointer",
    backgroundColor: { default: null, ":hover": "var(--foreground, currentColor)" },
    color: { default: null, ":hover": "var(--background, #fff)" },
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: 0, ":focus-visible": local.ring },
  },
})

const cellStyle = [null, styles.cellInk, styles.cellBrand] as const
const swatchStyle = { 0: styles.swatchErase, 1: styles.swatchInk, 2: styles.swatchBrand } as const

/** A tiny pixel-art pad. Drag to paint; the first cell touched decides paint or erase. */
export function PixelCanvas({
  value,
  defaultValue,
  onValueChange,
  cols = 16,
  rows = 16,
  readOnly = false,
  "aria-label": ariaLabel = "Pixel canvas",
  className,
  xstyle,
  ...props
}: PixelCanvasProps) {
  const id = React.useId()
  const size = Math.max(1, cols) * Math.max(1, rows)
  const [inner, setInner] = React.useState<number[]>(() => defaultValue ?? [])
  const raw = value ?? inner
  const pixels = React.useMemo(() => Array.from({ length: size }, (_, i) => (raw[i] === 1 || raw[i] === 2 ? raw[i] : 0)), [raw, size])
  const [ink, setInk] = React.useState<Pixel>(1)
  const [focus, setFocus] = React.useState(0)
  const gridRef = React.useRef<HTMLDivElement>(null)
  const strokeRef = React.useRef<{ paint: number; last: number; pixels: number[] } | null>(null)
  const focusIndex = Math.min(focus, size - 1)

  const commit = React.useCallback((next: number[]) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }, [value, onValueChange])

  const paintFor = (current: number) => (ink === 0 || current === ink ? 0 : ink)

  const indexAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)
    const cell = el instanceof HTMLElement && gridRef.current?.contains(el) ? el.closest<HTMLElement>("[data-index]") : null
    return cell ? Number(cell.dataset.index) : -1
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (readOnly || e.button !== 0) return
    const i = indexAt(e.clientX, e.clientY)
    if (i < 0) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const paint = paintFor(pixels[i])
    const next = pixels.slice()
    next[i] = paint
    strokeRef.current = { paint, last: i, pixels: next }
    setFocus(i)
    commit(next)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stroke = strokeRef.current
    if (!stroke) return
    const i = indexAt(e.clientX, e.clientY)
    if (i < 0 || i === stroke.last) return
    stroke.last = i
    if (stroke.pixels[i] === stroke.paint) return
    const next = stroke.pixels.slice()
    next[i] = stroke.paint
    stroke.pixels = next
    commit(next)
  }

  const endStroke = () => { strokeRef.current = null }

  const moveFocus = (i: number) => {
    setFocus(i)
    gridRef.current?.querySelector<HTMLElement>(`[data-index="${i}"]`)?.focus()
  }

  const onCellKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const r = Math.floor(i / cols)
    const c = i % cols
    let n = -1
    if (e.key === "ArrowRight") n = c < cols - 1 ? i + 1 : i
    else if (e.key === "ArrowLeft") n = c > 0 ? i - 1 : i
    else if (e.key === "ArrowDown") n = r < rows - 1 ? i + cols : i
    else if (e.key === "ArrowUp") n = r > 0 ? i - cols : i
    else if (e.key === "Home") n = r * cols
    else if (e.key === "End") n = r * cols + cols - 1
    if (n < 0) return
    e.preventDefault()
    moveFocus(n)
  }

  const onCellClick = (e: React.MouseEvent<HTMLButtonElement>, i: number) => {
    if (readOnly || e.detail !== 0) return // pointer strokes are handled on the grid
    const next = pixels.slice()
    next[i] = paintFor(pixels[i])
    commit(next)
  }

  const sx = stylex.props(styles.root, xstyle)
  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div
        ref={gridRef}
        role="group"
        aria-label={ariaLabel}
        aria-describedby={readOnly ? undefined : `${id}-ink`}
        {...stylex.props(styles.grid, styles.columns(`repeat(${cols}, minmax(0, 1fr))`))}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endStroke}
        onPointerCancel={endStroke}
        onLostPointerCapture={endStroke}
      >
        {pixels.map((v, i) => (
          <button
            key={i}
            type="button"
            {...stylex.props(styles.reset, styles.cell, cellStyle[v], readOnly && styles.cellReadOnly)}
            data-index={i}
            tabIndex={i === focusIndex ? 0 : -1}
            aria-label={`Row ${Math.floor(i / cols) + 1}, column ${(i % cols) + 1}, ${NAMES[v]}`}
            aria-disabled={readOnly || undefined}
            onFocus={() => setFocus(i)}
            onKeyDown={e => onCellKeyDown(e, i)}
            onClick={e => onCellClick(e, i)}
          />
        ))}
      </div>
      {!readOnly && (
        <div {...stylex.props(styles.bar)}>
          <div {...stylex.props(styles.tools)} role="group" aria-label="Ink">
            {INKS.map(option => (
              <button
                key={option.value}
                type="button"
                {...stylex.props(styles.reset, styles.ink, swatchStyle[option.value], ink === option.value && styles.inkPressed)}
                aria-pressed={ink === option.value}
                aria-label={option.name}
                title={option.name}
                onClick={() => setInk(option.value)}
              />
            ))}
            <span id={`${id}-ink`} hidden>{`${INKS.find(o => o.value === ink)?.name} selected`}</span>
          </div>
          <div {...stylex.props(styles.tools)}>
            <button type="button" {...stylex.props(styles.reset, styles.button)} onClick={() => commit(new Array(size).fill(0))}>Clear</button>
            <button type="button" {...stylex.props(styles.reset, styles.button)} onClick={() => commit(pixels.map(v => (v ? 0 : 1)))}>Invert</button>
          </div>
        </div>
      )}
    </div>
  )
}
