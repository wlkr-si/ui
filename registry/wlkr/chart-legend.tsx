"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { chart, color, control, duration, ease, focus, media, press, radius, space, weight } from "./tokens.stylex"

export type ChartColor = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
export type ChartLegendSeries = { id: string; label: string; color?: ChartColor }
export type ChartLegendProps = Omit<React.ComponentProps<"ul">, "children" | "style"> & {
  series: readonly ChartLegendSeries[]
  /** Where the legend sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const colors: readonly ChartColor[] = [1, 2, 3, 4, 5, 6, 7, 8]
const shapes: Record<ChartColor, string> = {
  1: "M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Z",
  2: "M1 1h14v14H1Z",
  3: "M8 0l8 8-8 8-8-8Z",
  4: "M8 0l8 15H0Z",
  5: "M4 0h8l4 8-4 8H4L0 8Z",
  6: "M0 1h16L8 16Z",
  7: "M5 0h6v5h5v6h-5v5H5v-5H0V5h5Z",
  8: "M8 0l2.5 5.5 5.5 2.5-5.5 2.5L8 16l-2.5-5.5L0 8l5.5-2.5Z",
}

/** Effects only ChartLegend has. Everything else comes from the tokens. */
const local = {
  /** Series other than the highlighted one fade to this. */
  dim: 0.55,
  leading: 1.3,
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: space[1],
    padding: 0,
    margin: 0,
    listStyle: "none",
    fontFamily: "inherit",
  },
  item: {
    WebkitTapHighlightColor: "transparent",
    touchAction: "manipulation",
    userSelect: "none",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: control.gapXs,
    minInlineSize: 0,
    minBlockSize: control.hXs,
    maxInlineSize: "100%",
    paddingBlock: 0,
    paddingInline: control.pxXs,
    borderRadius: radius.md,
    // A mouse press keeps the hover fill, as hover comes later in the cascade; a touch press shows the active fill.
    backgroundColor: { default: "transparent", ":active": color.fillActive, [media.hover]: { default: null, ":hover": color.fillHover } },
    color: color.contentPrimary,
    fontFamily: "inherit",
    fontSize: control.textXs,
    fontWeight: weight.medium,
    lineHeight: local.leading,
    textAlign: "start",
    overflowWrap: "anywhere",
    transitionProperty: { default: "background-color, opacity, transform", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    transform: { default: null, ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  dimmed: { opacity: local.dim },
  shape: {
    display: "block",
    flex: "none",
    inlineSize: chart.pointSize,
    blockSize: chart.pointSize,
  },
})

const HighlightContext = React.createContext<{
  highlighted: string | null
  setHighlighted: (id: string | null) => void
} | null>(null)

/** Connects a legend and its plot. ChartCard supplies it for its contents. */
export function ChartLegendScope({ children }: { children: React.ReactNode }) {
  const [highlighted, setHighlighted] = React.useState<string | null>(null)
  return <HighlightContext.Provider value={{ highlighted, setHighlighted }}>{children}</HighlightContext.Provider>
}

export function useChartHighlight() {
  return React.useContext(HighlightContext)?.highlighted ?? null
}

export function chartColor(index: number, color?: ChartColor) {
  return color ?? colors[index % colors.length]
}

export function ChartMarker({ color, className }: { color: ChartColor; className?: string }) {
  return <path className={className} fill={`var(--wlkr-chart-${color})`} d={shapes[color]} vectorEffect="non-scaling-stroke" />
}

export function ChartLegend({ series, className, xstyle, ...props }: ChartLegendProps) {
  const scope = React.useContext(HighlightContext)
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [focused, setFocused] = React.useState<string | null>(null)
  const highlighted = hovered ?? focused
  const setSharedHighlight = scope?.setHighlighted

  React.useEffect(() => {
    setSharedHighlight?.(highlighted)
    return () => setSharedHighlight?.(null)
  }, [highlighted, setSharedHighlight])

  if (series.length < 2) return null

  const sx = stylex.props(styles.root, xstyle)
  return (
    <ul {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} role="list" aria-label={props["aria-label"] ?? "Series"}>
      {series.map(({ id, label, color }, index) => <li key={id}
          tabIndex={0}
          {...stylex.props(styles.item, highlighted !== null && highlighted !== id && styles.dimmed)}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(id) }}
          onPointerLeave={() => setHovered(null)}
          onFocus={() => setFocused(id)}
          onBlur={() => setFocused(null)}
        >
          <svg {...stylex.props(styles.shape)} aria-hidden="true" viewBox="0 0 16 16"><ChartMarker color={chartColor(index, color)} /></svg>
          {label}
      </li>)}
    </ul>
  )
}
