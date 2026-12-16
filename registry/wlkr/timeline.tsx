"use client"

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

/** The timeline's size, read by each item so it can pick its own styles. */
const TimelineSizeContext = React.createContext<TimelineSize>("default")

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
  },
  item: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: `${markerMd} minmax(0, 1fr)`,
    columnGap: space[3],
    paddingBlockEnd: { default: space[5], ":last-child": 0 },
    /** The rail runs from under one marker to just above the next, so the last item ends the line. */
    "::before": {
      content: { default: "''", ":last-child": "none" },
      position: "absolute",
      insetBlockStart: `calc(${markerMd} + ${space["0_5"]})`,
      insetBlockEnd: space["0_5"],
      insetInlineStart: `calc((${markerMd} - ${control.border}) / 2)`,
      inlineSize: control.border,
      backgroundColor: color.borderDefault,
    },
  },
  itemSm: {
    gridTemplateColumns: `${markerSm} minmax(0, 1fr)`,
    paddingBlockEnd: { default: space[3], ":last-child": 0 },
    "::before": {
      insetBlockStart: `calc(${markerSm} + ${space["0_5"]})`,
      insetInlineStart: `calc((${markerSm} - ${control.border}) / 2)`,
    },
  },
  marker: {
    display: "grid",
    placeItems: "center",
    inlineSize: markerMd,
    blockSize: markerMd,
  },
  markerSm: { inlineSize: markerSm, blockSize: markerSm },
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
    "--wlkr-icon-size": `calc(${space[3]} + ${space["0_5"]})`,
    inlineSize: "100%",
    blockSize: "100%",
    backgroundColor: color.surfaceRaised,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
  },
  iconSm: { "--wlkr-icon-size": space[3] },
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
    lineHeight: markerMd,
  },
  headSm: { lineHeight: markerSm },
  title: {
    minInlineSize: 0,
    color: color.contentPrimary,
    fontSize: control.textMd,
    fontWeight: weight.medium,
    overflowWrap: "anywhere",
  },
  time: {
    flex: "none",
    color: color.contentTertiary,
    fontFamily: font.mono,
    fontSize: text.xs,
    fontVariantNumeric: "tabular-nums",
    whiteSpace: "nowrap",
  },
  timeSm: { fontSize: text["2xs"] },
  body: {
    marginBlockStart: space["0_5"],
    color: color.contentSecondary,
    fontSize: control.textMd,
    lineHeight: local.bodyLeading,
    overflowWrap: "anywhere",
  },
  textSm: { fontSize: control.textSm },
})

function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

export function Timeline({ size = "default", className, xstyle, children, ...props }: TimelineProps) {
  return <ol {...props} {...withClass(stylex.props(styles.root, xstyle), className)} data-size={size}>
    <TimelineSizeContext.Provider value={size}>{children}</TimelineSizeContext.Provider>
  </ol>
}

export function TimelineItem({ title, time, dateTime, icon, tone = "neutral", current, className, children, ...props }: TimelineItemProps) {
  const sm = React.useContext(TimelineSizeContext) === "sm"
  const ink = tone === "neutral" && current ? styles.neutralCurrent : styles[tone]
  return (
    <li {...props} {...withClass(stylex.props(styles.item, sm && styles.itemSm), className)} data-tone={tone} data-current={current || undefined} aria-current={current ? "step" : undefined}>
      <span {...stylex.props(styles.marker, sm && styles.markerSm)} aria-hidden="true">
        <span {...stylex.props(styles.node, ink, icon ? [styles.icon, sm && styles.iconSm] : null, current && [styles.current, icon ? styles.currentIcon : null])} data-wlkr-icons={icon ? "" : undefined}>{icon}</span>
      </span>
      <div {...stylex.props(styles.content)}>
        <div {...stylex.props(styles.head, sm && styles.headSm)}>
          <div {...stylex.props(styles.title, sm && styles.textSm)}>{title}</div>
          {time != null && <time {...stylex.props(styles.time, sm && styles.timeSm)} dateTime={dateTime}>{time}</time>}
        </div>
        {children != null && children !== false && <div {...stylex.props(styles.body, sm && styles.textSm)}>{children}</div>}
      </div>
    </li>
  )
}
