import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, ease, media, radius, space } from "./tokens.stylex"

export type StatusDotStatus = "live" | "busy" | "warning" | "error" | "idle"

export type StatusDotProps = Omit<React.ComponentPropsWithRef<"span">, "children" | "style"> & {
  status?: StatusDotStatus
  /** Visible label beside the dot. */
  children?: React.ReactNode
  /** Accessible text when there is no visible label. Defaults to the status name. */
  label?: string
  /** Animate the dot. Defaults to on for `live` and `busy`. */
  pulse?: boolean
  shape?: "round" | "square"
  /** Dot size: 6px or 8px. */
  size?: "sm" | "md"
  /** Ends a long label in an ellipsis on one line instead of wrapping, for status bars and narrow rows. */
  truncate?: boolean
  /** Where the status sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const NAMES: Record<StatusDotStatus, string> = { live: "Live", busy: "Busy", warning: "Warning", error: "Error", idle: "Idle" }

/** Values only Status Dot has. Everything else comes from the tokens. */
const local = {
  /** One ping or one breath. */
  cycle: "1.8s",
  /** How far the ping ring grows before it fades. */
  spread: 2.5,
  pingStart: 0.5,
  blinkLow: 0.4,
}

const ping = stylex.keyframes({
  "0%": { opacity: local.pingStart, transform: "none" },
  "70%": { opacity: 0, transform: `scale(${local.spread})` },
  "100%": { opacity: 0, transform: `scale(${local.spread})` },
})
const blink = stylex.keyframes({ "50%": { opacity: local.blinkLow } })

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    alignItems: "baseline",
    gap: space[2],
    maxWidth: "100%",
    verticalAlign: "baseline",
    fontFamily: "inherit",
  },
  rootSm: { gap: space["1_5"] },
  /** The dot sits centred on the x-height, whatever the font size. */
  mark: { position: "relative", display: "inline-flex", flex: "none", alignItems: "center", width: space[2], height: "1ex" },
  markSm: { width: space["1_5"] },
  dot: {
    boxSizing: "border-box",
    flex: "none",
    width: space[2],
    height: space[2],
    borderRadius: radius.full,
    backgroundColor: color.contentTertiary,
  },
  dotSm: { width: space["1_5"], height: space["1_5"] },
  square: { borderRadius: 0 },
  live: { backgroundColor: color.brand },
  busy: { backgroundColor: color.contentPrimary },
  warning: { backgroundColor: color.warning },
  error: { backgroundColor: color.danger },
  idle: { backgroundColor: color.contentTertiary },
  /** Idle is a hollow ring. */
  hollow: { backgroundColor: "transparent", borderWidth: control.border, borderStyle: "solid", borderColor: color.contentTertiary },
  ring: { position: "absolute", insetInlineStart: 0, opacity: 0, pointerEvents: "none" },
  ping: {
    animationName: { default: ping, [media.reducedMotion]: "none" },
    animationDuration: local.cycle,
    animationTimingFunction: ease.out,
    animationIterationCount: "infinite",
  },
  blink: {
    animationName: { default: blink, [media.reducedMotion]: "none" },
    animationDuration: local.cycle,
    animationTimingFunction: ease.inOut,
    animationIterationCount: "infinite",
  },
  text: { minWidth: 0 },
  truncate: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  hidden: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})

/** A dot and a word. Live things ping; busy things breathe. */
export function StatusDot({ status = "idle", children, label, pulse, shape = "round", size = "md", truncate, className, xstyle, ...props }: StatusDotProps) {
  const safeStatus: StatusDotStatus = status in NAMES ? status : "idle"
  const moving = pulse ?? (safeStatus === "live" || safeStatus === "busy")
  const motion = moving ? (safeStatus === "busy" ? "blink" : "ping") : undefined
  const hasLabel = children !== undefined && children !== null && children !== false && children !== ""
  const small = size === "sm"
  const square = shape === "square"
  const sx = stylex.props(styles.root, small && styles.rootSm, xstyle)
  return (
    <span {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <span {...stylex.props(styles.mark, small && styles.markSm)} aria-hidden="true">
        <span {...stylex.props(styles.dot, small && styles.dotSm, styles[safeStatus], safeStatus === "idle" && styles.hollow, square && styles.square, motion === "blink" && styles.blink)} />
        {motion === "ping" && <span {...stylex.props(styles.dot, small && styles.dotSm, styles[safeStatus], square && styles.square, styles.ring, styles.ping)} />}
      </span>
      {hasLabel
        ? <span {...stylex.props(styles.text, truncate && styles.truncate)}>{children}</span>
        : <span {...stylex.props(styles.hidden)}>{label || NAMES[safeStatus]}</span>}
    </span>
  )
}
