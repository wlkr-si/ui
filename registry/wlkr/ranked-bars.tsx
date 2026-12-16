import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { chart, color, font, media, space, text, weight } from "./tokens.stylex"

export type RankedBar = { id?: string; label: string; value: number }
export type RankedBarsProps = Omit<React.ComponentProps<"ol">, "children" | "style"> & {
  label: string
  items: readonly RankedBar[]
  max?: number
  unit?: string
  formatValue?: (value: number) => string
  /** Where the ranking sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const number = new Intl.NumberFormat("en", { maximumSignificantDigits: 8 })

/** Values only Ranked Bars has. Everything else comes from the tokens. */
const local = {
  leading: 1.4,
}

const styles = stylex.create({
  list: {
    display: "grid",
    gap: space[3],
    minInlineSize: 0,
    padding: 0,
    margin: 0,
    listStyle: "none",
    fontFamily: "inherit",
  },
  empty: {
    margin: 0,
    color: color.chartAxisText,
    fontSize: text.xs,
  },
  row: {
    display: "grid",
    gap: space["1_5"],
    minInlineSize: 0,
  },
  label: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: space[2],
    color: color.contentPrimary,
    fontSize: text.xs,
    fontWeight: weight.medium,
    lineHeight: local.leading,
    overflowWrap: "anywhere",
  },
  value: {
    flex: "none",
    fontFamily: font.mono,
    fontVariantNumeric: "tabular-nums",
  },
  track: {
    position: "relative",
    display: "block",
    blockSize: chart.pointSize,
    borderStartEndRadius: chart.barRadius,
    borderEndEndRadius: chart.barRadius,
    backgroundColor: color.chartGrid,
    // Windows high contrast draws the track and the fill in system colours.
    outlineWidth: { default: null, [media.forcedColors]: chart.ruleWidth },
    outlineStyle: { default: null, [media.forcedColors]: "solid" },
    outlineColor: { default: null, [media.forcedColors]: "CanvasText" },
    "::after": {
      content: "''",
      position: "absolute",
      insetBlock: 0,
      insetInlineStart: 0,
      inlineSize: "var(--wlkr-ranked-bars-fill)",
      borderRadius: "inherit",
      backgroundColor: { default: color.contentPrimary, [media.forcedColors]: "Highlight" },
      forcedColorAdjust: { default: null, [media.forcedColors]: "none" },
    },
  },
  /** The share of the track the bar fills, as a percentage. */
  fill: (share: string) => ({ "--wlkr-ranked-bars-fill": share }),
  meter: {
    position: "absolute",
    inset: 0,
    inlineSize: "100%",
    blockSize: "100%",
    margin: 0,
    opacity: 0,
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function RankedBars({ label, items, max, unit = "", formatValue, className, xstyle, ...props }: RankedBarsProps) {
  const ranked = items.filter(item => Number.isFinite(item.value)).sort((a, b) => b.value - a.value)
  const largest = ranked[0]?.value ?? 0
  const limit = max != null && Number.isFinite(max) && max > 0 ? max : largest > 0 ? largest : 1

  return ranked.length > 0 ? <ol {...props} role="list" aria-label={label} {...withClass(stylex.props(styles.list, xstyle), className)}>
    {ranked.map(({ id, label: itemLabel, value }, index) => {
      const fill = Math.min(limit, Math.max(0, value))
      const text = formatValue?.(value) ?? `${number.format(value)}${unit}`
      return <li key={id ?? index} {...stylex.props(styles.row)}>
        <span {...stylex.props(styles.label)} aria-hidden="true">
          <span>{itemLabel}</span><span {...stylex.props(styles.value)}>{text}</span>
        </span>
        <span {...stylex.props(styles.track, styles.fill(`${(fill / limit) * 100}%`))}>
          <meter {...stylex.props(styles.meter)} min={0} max={limit} value={value} aria-label={itemLabel} aria-valuetext={text}>{text}</meter>
        </span>
      </li>
    })}
  </ol> : <p {...withClass(stylex.props(styles.empty, xstyle), className)}>No data</p>
}
