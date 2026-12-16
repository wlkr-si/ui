"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { chart, color, duration, ease, focus, media, radius } from "./tokens.stylex"

export type SparklinePoint = { index: number; value: number }

export type SparklineProps = Omit<React.ComponentPropsWithRef<"span">, "children" | "style"> & {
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
  /** Where the sparkline sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

// Room for the line's round end on the left, and for the latest point and its ring elsewhere.
const PAD_START = 1
const PAD_END = 6
const PAD_BLOCK = 5

/** Effects only Sparkline has. Everything else comes from the tokens. */
const local = {
  /** The soft area under the line, as a share of the line colour. */
  area: "12%",
}

const draw = stylex.keyframes({
  from: { clipPath: "inset(-50% 100% -50% 0)" },
  to: { clipPath: "inset(-50% -50% -50% 0)" },
})
const show = stylex.keyframes({ from: { opacity: 0 } })

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-block",
    maxWidth: "100%",
    lineHeight: 0,
    verticalAlign: "middle",
  },
  width: (width: string) => ({ width }),
  svg: {
    display: "block",
    width: "100%",
    overflow: "visible",
    borderRadius: radius.xs,
    touchAction: "pan-y",
    cursor: "crosshair",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    // Nested, because StyleX ranks a bare :focus above :focus-visible; :focus:focus-visible outranks both.
    outlineStyle: { default: null, ":focus": { default: "none", ":focus-visible": "solid" } },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  /** The line draws once, quickly, the first time it appears; showing it again later (a tab coming back) does not replay it. */
  drawing: {
    animationName: { default: draw, [media.reducedMotion]: "none" },
    animationDuration: duration.slow,
    animationTimingFunction: ease.out,
    animationFillMode: "backwards",
  },
  line: {
    fill: "none",
    stroke: color.contentPrimary,
    strokeWidth: chart.lineWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  area: { fill: `color-mix(in srgb, ${color.contentPrimary} ${local.area}, transparent)` },
  hair: { stroke: color.borderStrong, strokeWidth: chart.ruleWidth },
  point: {
    position: "absolute",
    width: chart.pointSize,
    height: chart.pointSize,
    borderRadius: radius.full,
    backgroundColor: color.contentPrimary,
    boxShadow: `0 0 0 ${chart.ringWidth} ${color.surfaceRaised}`,
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
  },
  at: (left: string, top: string) => ({ left, top }),
  /** The latest point appears once the line has reached it. */
  showing: {
    animationName: { default: show, [media.reducedMotion]: "none" },
    animationDuration: duration.fast,
    animationTimingFunction: ease.out,
    animationDelay: duration.slow,
    animationFillMode: "backwards",
  },
})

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
  xstyle,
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

  const drawing = animate && !drawn
  const sx = stylex.props(styles.root, styles.width(`${width}px`), xstyle)

  return (
    <span {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} onAnimationEnd={event => {
      props.onAnimationEnd?.(event)
      if (event.animationName === show || (event.animationName === draw && markIndex === null)) setDrawn(true)
    }}>
      <svg
        {...stylex.props(styles.svg, drawing && styles.drawing)}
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
        {fill && area && <path {...stylex.props(styles.area)} d={area} />}
        {line && <path {...stylex.props(styles.line)} d={line} vectorEffect="non-scaling-stroke" />}
        {shown !== null && <line {...stylex.props(styles.hair)} x1={xAt(shown)} x2={xAt(shown)} y1={0} y2={height} vectorEffect="non-scaling-stroke" />}
      </svg>
      {markIndex !== null && <span
        {...stylex.props(styles.point, styles.at(`${(xAt(markIndex) / width) * 100}%`, `${yAt(values[markIndex])}px`), drawing && shown === null && styles.showing)}
        aria-hidden="true"
      />}
    </span>
  )
}
