"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type SparklinePoint = { index: number; value: number }

export type SparklineProps = Omit<React.ComponentPropsWithRef<"span">, "children"> & {
  data: number[]
  /** Preferred width in pixels. The line shrinks to fit a narrower container. */
  width?: number
  height?: number
  /** A soft area under the line. */
  fill?: boolean
  /** Lower bound of the y scale. Defaults to the smallest value. */
  min?: number
  /** Upper bound of the y scale. Defaults to the largest value. */
  max?: number
  /** Name read before the summary, e.g. "Requests". */
  label?: string
  /** Called with the nearest point while scrubbing, and null when it ends. */
  onScrub?: (point: SparklinePoint | null) => void
  /** Draw the line in on mount. */
  animate?: boolean
}

// Room for the line's round end on the left, and for the latest point and its ring elsewhere.
const PAD_START = 1
const PAD_END = 6
const PAD_BLOCK = 5

const styles = `
.wlkr-sparkline {
  --wlkr-sparkline-color: var(--wlkr-content-primary);
  --wlkr-sparkline-surface: var(--wlkr-surface-raised);
  position: relative; display: inline-block; width: var(--wlkr-sparkline-width); max-width: 100%;
  line-height: 0; vertical-align: middle;
}
.wlkr-sparkline-svg { display: block; width: 100%; overflow: visible; border-radius: var(--wlkr-radius-xs); touch-action: pan-y; cursor: crosshair; }
.wlkr-sparkline-svg:focus { outline: none; }
.wlkr-sparkline-svg:focus-visible { outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring); outline-offset: var(--wlkr-focus-offset); }
.wlkr-sparkline-line { fill: none; stroke: var(--wlkr-sparkline-color); stroke-width: var(--wlkr-chart-line-width); stroke-linecap: round; stroke-linejoin: round; }
.wlkr-sparkline-area { fill: color-mix(in srgb, var(--wlkr-sparkline-color) 12%, transparent); }
.wlkr-sparkline-hair { stroke: var(--wlkr-border-strong); stroke-width: var(--wlkr-chart-rule-width); }
.wlkr-sparkline-point {
  position: absolute; width: var(--wlkr-chart-point-size); height: var(--wlkr-chart-point-size);
  border-radius: var(--wlkr-radius-full); background: var(--wlkr-sparkline-color);
  box-shadow: 0 0 0 var(--wlkr-chart-ring-width) var(--wlkr-sparkline-surface);
  transform: translate(-50%, -50%); pointer-events: none;
}
/* The line draws once, quickly, the first time it appears; showing it again later (a tab coming back) does not replay it. */
.wlkr-sparkline[data-animate] .wlkr-sparkline-svg { animation: wlkr-sparkline-draw var(--wlkr-duration-slow) var(--wlkr-ease-out) backwards; }
.wlkr-sparkline[data-animate] .wlkr-sparkline-point[data-end] { animation: wlkr-sparkline-show var(--wlkr-duration-fast) var(--wlkr-ease-out) var(--wlkr-duration-slow) backwards; }
@keyframes wlkr-sparkline-draw { from { clip-path: inset(-50% 100% -50% 0); } to { clip-path: inset(-50% -50% -50% 0); } }
@keyframes wlkr-sparkline-show { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .wlkr-sparkline[data-animate] :is(.wlkr-sparkline-svg, .wlkr-sparkline-point) { animation: none; }
}
`

const r2 = (n: number) => Math.round(n * 100) / 100
const fmt = (n: number) => String(r2(n))

/** A small trend line ending on the latest point; scrub to read any point. */
export function Sparkline({
  data,
  width = 160,
  height = 40,
  fill = false,
  min,
  max,
  label,
  onScrub,
  animate = true,
  className,
  style,
  ...props
}: SparklineProps) {
  const [active, setActive] = React.useState<number | null>(null)
  const [drawn, setDrawn] = React.useState(!animate)

  const values = React.useMemo(() => data.filter(v => Number.isFinite(v)), [data])
  const n = values.length
  const lo = min ?? (n ? Math.min(...values) : 0)
  const hi = max ?? (n ? Math.max(...values) : 1)
  const span = hi - lo
  const padY = Math.min(PAD_BLOCK, height / 6)
  const innerW = Math.max(0, width - PAD_START - PAD_END)
  const innerH = Math.max(0, height - padY * 2)
  const stepX = n > 1 ? innerW / (n - 1) : 0
  const xAt = (i: number) => r2(n > 1 ? PAD_START + i * stepX : PAD_START + innerW)
  const yAt = (v: number) => {
    if (span <= 0) return r2(padY + innerH / 2)
    const t = Math.min(1, Math.max(0, (v - lo) / span))
    return r2(padY + (1 - t) * innerH)
  }

  let line = ""
  if (n === 1) line = `M${PAD_START} ${yAt(values[0])}H${r2(PAD_START + innerW)}`
  else if (n > 1) line = values.map((value, i) => `${i ? "L" : "M"}${xAt(i)} ${yAt(value)}`).join("")
  const area = line && `${line}V${height}H${PAD_START}Z`

  const shown = active !== null && active < n ? active : null
  const markIndex = shown ?? (n ? n - 1 : null)

  const scrub = (i: number | null) => {
    const next = i === null || n === 0 ? null : Math.min(n - 1, Math.max(0, i))
    setActive(next)
    onScrub?.(next === null ? null : { index: next, value: values[next] })
  }

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!n) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const x = ((e.clientX - rect.left) * width) / rect.width
    scrub(n > 1 ? Math.round((x - PAD_START) / stepX) : 0)
  }

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (!n) return
    const from = shown ?? n - 1
    let next: number | null | undefined
    if (e.key === "ArrowLeft") next = shown === null ? n - 1 : from - 1
    else if (e.key === "ArrowRight") next = shown === null ? n - 1 : from + 1
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = n - 1
    else if (e.key === "Escape") next = null
    if (next === undefined) return
    e.preventDefault()
    scrub(next)
  }

  const summary = n
    ? `min ${fmt(Math.min(...values))}, max ${fmt(Math.max(...values))}, latest ${fmt(values[n - 1])}`
    : "no data"
  const ariaLabel = label ? `${label}: ${summary}` : summary

  return <>
    <style href="wlkr-sparkline" precedence="default">{styles}</style>
    <span {...props} className={cn("wlkr-sparkline", className)} data-animate={animate && !drawn ? "" : undefined} onAnimationEnd={event => {
      props.onAnimationEnd?.(event)
      if (event.animationName === "wlkr-sparkline-show" || (event.animationName === "wlkr-sparkline-draw" && markIndex === null)) setDrawn(true)
    }} style={{ "--wlkr-sparkline-width": `${width}px`, ...style } as React.CSSProperties}>
      <svg
        className="wlkr-sparkline-svg"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerMove={onPointerMove}
        onPointerLeave={() => scrub(null)}
        onKeyDown={onKeyDown}
        onBlur={() => { if (shown !== null) scrub(null) }}
      >
        {fill && area && <path className="wlkr-sparkline-area" d={area} />}
        {line && <path className="wlkr-sparkline-line" d={line} vectorEffect="non-scaling-stroke" />}
        {shown !== null && <line className="wlkr-sparkline-hair" x1={xAt(shown)} x2={xAt(shown)} y1={0} y2={height} vectorEffect="non-scaling-stroke" />}
      </svg>
      {markIndex !== null && <span
        className="wlkr-sparkline-point"
        data-end={shown === null ? "" : undefined}
        aria-hidden="true"
        style={{ left: `${(xAt(markIndex) / width) * 100}%`, top: yAt(values[markIndex]) }}
      />}
    </span>
  </>
}
