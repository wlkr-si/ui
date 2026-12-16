import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, font, media, radius, space, text, weight } from "./tokens.stylex"

export type TimelineSize = "sm" | "default"
export type TimelineTone = "neutral" | "success" | "warning" | "danger" | "brand"
export type TimelineProps = Omit<React.ComponentProps<"ol">, "style"> & {
  size?: TimelineSize
  /** Where the timeline sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}
export type TimelineItemProps = Omit<React.ComponentProps<"li">, "title" | "style"> & {
  title: React.ReactNode
  time?: React.ReactNode
  dateTime?: string
  icon?: React.ReactNode
  tone?: TimelineTone
  current?: boolean
}

/** Values only Timeline has. Everything else comes from the tokens. */
const local = {
  /** Where the current ring starts its pulse, as a scale of its full size. An icon's ring starts closer. */
  pulseFrom: 0.55,
  pulseFromIcon: 0.75,
  pulsePeak: 0.6,
  /** The ring's opacity when it stops pulsing under reduced motion. */
  pulseRest: 0.35,
  bodyLeading: 1.5,
}

const markerMd = space[6]
const markerSm = space[5]

const pulse = stylex.keyframes({
  from: { transform: `scale(${local.pulseFrom})`, opacity: local.pulsePeak },
  to: { transform: "scale(1)", opacity: 0 },
})
const pulseIcon = stylex.keyframes({
  from: { transform: `scale(${local.pulseFromIcon})`, opacity: local.pulsePeak },
  to: { transform: "scale(1)", opacity: 0 },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    margin: 0,
    padding: 0,
    listStyle: "none",
    inlineSize: "100%",
    minInlineSize: 0,
    fontFamily: "inherit",
    /** The timeline hands its size to its items through these, so it can stay a server component. */
    "--wlkr-timeline-marker": markerMd,
    "--wlkr-timeline-step": space[5],
    "--wlkr-timeline-text": control.textMd,
    "--wlkr-timeline-time": text.xs,
    "--wlkr-timeline-icon": `calc(${space[3]} + ${space["0_5"]})`,
  },
  rootSm: {
    "--wlkr-timeline-marker": markerSm,
    "--wlkr-timeline-step": space[3],
    "--wlkr-timeline-text": control.textSm,
    "--wlkr-timeline-time": text["2xs"],
    "--wlkr-timeline-icon": space[3],
  },
  item: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "var(--wlkr-timeline-marker) minmax(0, 1fr)",
    columnGap: space[3],
    paddingBlockEnd: { default: "var(--wlkr-timeline-step)", ":last-child": 0 },
    /** The rail runs from under one marker to just above the next, so the last item ends the line. */
    "::before": {
      content: { default: "''", ":last-child": "none" },
      position: "absolute",
      insetBlockStart: `calc(var(--wlkr-timeline-marker) + ${space["0_5"]})`,
      insetBlockEnd: space["0_5"],
      insetInlineStart: `calc((var(--wlkr-timeline-marker) - ${control.border}) / 2)`,
      inlineSize: control.border,
      backgroundColor: color.borderDefault,
    },
  },
  marker: {
    display: "grid",
    placeItems: "center",
    inlineSize: "var(--wlkr-timeline-marker)",
    blockSize: "var(--wlkr-timeline-marker)",
  },
  node: {
    position: "relative",
    boxSizing: "border-box",
    display: "grid",
    placeItems: "center",
    inlineSize: space[2],
    blockSize: space[2],
    color: "var(--wlkr-timeline-tone)",
    backgroundColor: "var(--wlkr-timeline-tone)",
    borderRadius: radius.full,
  },
  neutral: { "--wlkr-timeline-tone": color.contentTertiary },
  neutralCurrent: { "--wlkr-timeline-tone": color.contentPrimary },
  success: { "--wlkr-timeline-tone": color.success },
  warning: { "--wlkr-timeline-tone": color.warning },
  danger: { "--wlkr-timeline-tone": color.danger },
  brand: { "--wlkr-timeline-tone": color.brand },
  /** An icon replaces the dot with a small ringed circle the size of the marker. */
  icon: {
    "--wlkr-icon-size": "var(--wlkr-timeline-icon)",
    inlineSize: "100%",
    blockSize: "100%",
    backgroundColor: color.surfaceRaised,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
  },
  /** A ring that pulses out from the current step, and stays still under reduced motion. */
  current: {
    "::after": {
      content: "''",
      position: "absolute",
      inset: `calc(${space[1]} * -1)`,
      borderWidth: focus.width,
      borderStyle: "solid",
      borderColor: "var(--wlkr-timeline-tone)",
      borderRadius: "inherit",
      opacity: { default: 0, [media.reducedMotion]: local.pulseRest },
      pointerEvents: "none",
      animationName: { default: pulse, [media.reducedMotion]: "none" },
      animationDuration: `calc(${duration.slower} * 4)`,
      animationTimingFunction: ease.out,
      animationIterationCount: "infinite",
    },
  },
  currentIcon: {
    "::after": { animationName: { default: pulseIcon, [media.reducedMotion]: "none" } },
  },
  content: { minInlineSize: 0 },
  head: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space[3],
    lineHeight: "var(--wlkr-timeline-marker)",
  },
  title: {
    minInlineSize: 0,
    color: color.contentPrimary,
    fontSize: "var(--wlkr-timeline-text)",
    fontWeight: weight.medium,
    overflowWrap: "anywhere",
  },
  time: {
    flex: "none",
    color: color.contentTertiary,
    fontFamily: font.mono,
    fontSize: "var(--wlkr-timeline-time)",
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  body: {
    marginBlockStart: space["0_5"],
    color: color.contentSecondary,
    fontSize: "var(--wlkr-timeline-text)",
    lineHeight: local.bodyLeading,
    overflowWrap: "anywhere",
  },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function Timeline({ size = "default", className, xstyle, children, ...props }: TimelineProps) {
  return <ol {...props} {...withClass(stylex.props(styles.root, size === "sm" && styles.rootSm, xstyle), className)} data-size={size}>
    {children}
  </ol>
}

export function TimelineItem({ title, time, dateTime, icon, tone = "neutral", current, className, children, ...props }: TimelineItemProps) {
  const ink = tone === "neutral" && current ? styles.neutralCurrent : styles[tone]
  return (
    <li {...props} {...withClass(stylex.props(styles.item), className)} data-tone={tone} data-current={current || undefined} aria-current={current ? "step" : undefined}>
      <span {...stylex.props(styles.marker)} aria-hidden="true">
        <span {...stylex.props(styles.node, ink, icon ? styles.icon : null, current && [styles.current, icon ? styles.currentIcon : null])} data-wlkr-icons={icon ? "" : undefined}>{icon}</span>
      </span>
      <div {...stylex.props(styles.content)}>
        <div {...stylex.props(styles.head)}>
          <div {...stylex.props(styles.title)}>{title}</div>
          {time != null && <time {...stylex.props(styles.time)} dateTime={dateTime}>{time}</time>}
        </div>
        {children != null && children !== false && <div {...stylex.props(styles.body)}>{children}</div>}
      </div>
    </li>
  )
}
