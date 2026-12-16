import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, radius, space, text, weight } from "./tokens.stylex"

export type StatTrend = {
  direction: "up" | "down" | "flat"
  value: React.ReactNode
  /** Whether the change is good news. Defaults to success for up, danger for down and neutral for flat. */
  tone?: "success" | "danger" | "neutral"
}
export type StatProps = Omit<React.ComponentProps<"div">, "children" | "style"> & {
  label: React.ReactNode
  value: React.ReactNode
  note?: React.ReactNode
  trend?: StatTrend
  /** A small mark beside the label that says what is being counted. */
  icon?: React.ReactNode
  /** A small chart, such as a Sparkline, across the foot of the tile. */
  chart?: React.ReactNode
  /** Sets the stat on a flat tint of the page. Leave it off unless space alone cannot separate it. */
  tint?: boolean
  /** Where the stat sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type StatsProps = Omit<React.ComponentProps<"div">, "style"> & {
  /** Where the grid sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Stat has. Everything else comes from the tokens. */
const local = {
  /** A reading's width per character, as a share of its size, used to fit a long reading to its tile. */
  glyph: 0.58,
  /** The characters a reading is fitted for when its length is unknown. */
  chars: "8",
  tracking: "-0.02em",
  labelLeading: 1.4,
  valueLeading: 1.1,
  textLeading: 1.5,
}

const styles = stylex.create({
  root: {
    "--wlkr-stat-chars": local.chars,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    gap: space["1_5"],
    color: color.contentPrimary,
    fontFamily: "inherit",
    overflowWrap: "anywhere",
    // Inside Stats the grid sets each tile's width, so a tile can measure itself and fit a long reading. Stats hands
    // the container type down as a custom property, so both stay server components.
    containerName: "wlkr-stat",
    // eslint-disable-next-line @stylexjs/valid-styles -- a custom property with a keyword fallback: valid CSS the rule's list does not cover
    containerType: "var(--wlkr-stats-tile, normal)",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
  /** The reading's length in characters, when it is plain text. */
  chars: (chars: string) => ({ "--wlkr-stat-chars": chars }),
  /** By default a stat draws nothing around its figure. */
  tint: {
    padding: space[4],
    borderRadius: radius.xl,
    backgroundColor: color.surfaceRaised,
    // Windows high contrast keeps the tile's edge.
    outlineWidth: { default: null, ":focus-visible": focus.width, [media.forcedColors]: control.border },
    outlineStyle: { default: null, ":focus-visible": "solid", [media.forcedColors]: "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing, [media.forcedColors]: "CanvasText" },
  },
  label: { margin: 0, fontSize: text.md, fontWeight: weight.semibold, lineHeight: local.labelLeading },
  head: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: space[2] },
  headLabel: { minWidth: 0 },
  /** The icon's own margin, moved onto its box: icons come in as children and are sized by the slot rule. */
  icon: { "--wlkr-icon-size": control.iconMd, display: "inline-grid", flex: "none", paddingBlock: space["0_5"], color: color.contentSecondary },
  value: {
    margin: 0,
    fontFamily: "inherit",
    letterSpacing: local.tracking,
    fontWeight: weight.semibold,
    fontVariantNumeric: "tabular-nums",
    lineHeight: local.valueLeading,
    // A long reading steps its size down to fit the tile instead of overflowing or being cut off.
    fontSize: { default: text["2xl"], "@supports (width: 1cqi)": `clamp(${text.md}, calc(100cqi / (var(--wlkr-stat-chars) * ${local.glyph})), ${text["2xl"]})` },
  },
  reading: { direction: "ltr", unicodeBidi: "isolate" },
  note: { margin: 0, color: color.contentSecondary, fontSize: text.md, lineHeight: local.textLeading },
  trend: {
    position: "relative",
    display: "flex",
    alignSelf: "flex-start",
    alignItems: "center",
    gap: space["0_5"],
    maxWidth: "100%",
    margin: 0,
    color: color.contentSecondary,
    fontSize: text.xs,
    fontWeight: weight.medium,
    fontVariantNumeric: "tabular-nums",
    lineHeight: local.textLeading,
  },
  success: { color: color.success },
  danger: { color: color.danger },
  neutral: {},
  arrow: { flex: "none", width: control.iconXs, height: control.iconXs },
  sr: { position: "absolute", width: "1px", height: "1px", margin: "-1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
  /** Lays the chart out as a block across the tile. */
  chart: { display: "flex", flexDirection: "column", minWidth: 0, marginTop: "auto", paddingTop: space["1_5"] },
  chartFill: { width: "100%", minWidth: 0 },
  grid: {
    "--wlkr-stats-tile": "inline-size",
    display: "grid",
    // On a page, Stats follow the window; inside a PageLayout they follow the layout's own width, with its gutter.
    "--wlkr-stats-auto": { default: "repeat(2, minmax(0, 1fr))", [media.sidebarUp]: "repeat(4, minmax(0, 1fr))" },
    "--wlkr-stats-columns": {
      default: null,
      "@container wlkr-page-layout (width <= 320px)": "minmax(0, 1fr)",
      "@container wlkr-page-layout (320px < width < 720px)": "repeat(2, minmax(0, 1fr))",
      "@container wlkr-page-layout (width >= 720px)": "repeat(4, minmax(0, 1fr))",
    },
    gridTemplateColumns: "var(--wlkr-stats-columns, var(--wlkr-stats-auto))",
    minWidth: 0,
    gap: { default: `var(--wlkr-page-layout-gap, ${space[6]})`, [stylex.when.descendant("[data-tint]")]: space[2] },
    margin: 0,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

const trends = {
  up: { Icon: ArrowUp, name: "Up", tone: "success" },
  down: { Icon: ArrowDown, name: "Down", tone: "danger" },
  flat: { Icon: ArrowRight, name: "No change", tone: "neutral" },
} as const

function Trend({ direction, value, tone }: StatTrend) {
  const { Icon, name, tone: usual } = trends[direction]
  const ink = tone ?? usual
  return <p {...stylex.props(styles.trend, styles[ink])} data-tone={ink}>
    <Icon aria-hidden="true" {...stylex.props(styles.arrow)} />
    <span {...stylex.props(styles.sr)}>{name} </span>
    <span {...stylex.props(styles.reading)}>{value}</span>
  </p>
}

/** A chart component, such as Sparkline, is handed an xstyle that stretches it across the tile, because StyleX lets
 *  nothing else reach it. Plain elements stretch on their own in the column. */
function fill(chart: React.ReactNode) {
  if (!React.isValidElement<{ xstyle?: LayoutStyles }>(chart)) return chart
  const component = typeof chart.type === "function" || (typeof chart.type === "object" && chart.type !== null)
  return component ? React.cloneElement(chart, { xstyle: [styles.chartFill, chart.props.xstyle] }) : chart
}

export function Stat({ label, value, note, trend, icon, chart, tint, className, xstyle, ...props }: StatProps) {
  // A long reading steps its size down to fit the tile instead of overflowing or being cut off.
  const chars = typeof value === "string" || typeof value === "number" ? String(value).length : undefined
  const name = <p {...stylex.props(styles.label, icon != null && styles.headLabel)}>{label}</p>
  return <div {...props} {...withClass(stylex.props(styles.root, chars ? styles.chars(String(chars)) : null, tint && [styles.tint, stylex.defaultMarker()], xstyle), className)} data-tint={tint || undefined}>
    {icon != null ? <div {...stylex.props(styles.head)}>{name}<span {...stylex.props(styles.icon)} data-wlkr-icons="" aria-hidden="true">{icon}</span></div> : name}
    <p {...stylex.props(styles.value)}><span {...stylex.props(styles.reading)}>{value}</span></p>
    {trend && <Trend {...trend} />}
    {note != null && <p {...stylex.props(styles.note)}>{note}</p>}
    {chart != null && <div {...stylex.props(styles.chart)}>{fill(chart)}</div>}
  </div>
}
export function Stats({ className, xstyle, children, ...props }: StatsProps) {
  return <div {...props} {...withClass(stylex.props(styles.grid, xstyle), className)}>{children}</div>
}
