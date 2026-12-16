import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, media, radius, space, weight } from "./tokens.stylex"

export type ProgressSize = "xs" | "sm" | "default" | "lg"
export type ProgressProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  label: string
  value?: number | null
  max?: number
  valueText?: string
  size?: ProgressSize
  hideLabel?: boolean
  announce?: boolean
  /** Where the progress bar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Progress has. Everything else comes from the tokens. */
const local = {
  leading: 1.2,
  /** The indeterminate bar's share of the track, and how far it travels: to the far end and back. */
  sweepWidth: "35%",
  travel: "186%",
  travelRtl: "-186%",
  sweepCycle: `calc(${duration.slower} * 3)`,
  /** The stripes that stand in for the sweep under reduced motion. */
  stripes: `repeating-linear-gradient(135deg, ${color.actionPrimary} 0 ${space[1]}, transparent ${space[1]} ${space[2]})`,
}

const sweep = stylex.keyframes({
  from: { transform: "translateX(0)" },
  to: { transform: "translateX(var(--wlkr-progress-travel))" },
})

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "grid",
    alignContent: "center",
    inlineSize: "100%",
    minInlineSize: 0,
    fontFamily: "inherit",
  },
  rootXs: { gap: control.gapXs, minBlockSize: control.hXs },
  rootSm: { gap: control.gapSm, minBlockSize: control.hSm },
  rootMd: { gap: control.gapMd, minBlockSize: control.hMd },
  rootLg: { gap: control.gapLg, minBlockSize: control.hLg },

  readout: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "baseline",
    rowGap: space["0_5"],
    columnGap: space[2],
    lineHeight: local.leading,
    overflowWrap: "anywhere",
  },
  readoutXs: { fontSize: control.textXs },
  readoutSm: { fontSize: control.textSm },
  readoutMd: { fontSize: control.textMd },
  readoutLg: { fontSize: control.textLg },
  label: { color: color.contentPrimary, fontWeight: weight.medium },
  value: { color: color.contentSecondary, fontVariantNumeric: "tabular-nums" },

  track: {
    position: "relative",
    overflow: "hidden",
    blockSize: space[1],
    backgroundColor: color.fillSecondary,
    borderRadius: radius.full,
  },
  fill: {
    display: "block",
    blockSize: "100%",
    backgroundColor: color.actionPrimary,
    borderRadius: "inherit",
    transitionProperty: { default: "clip-path", [media.reducedMotion]: "none" },
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
  /** The fill spans the track and is clipped to the value, so a change animates without relaying out the bar. */
  determinate: {
    clipPath: {
      default: `inset(0 var(--wlkr-progress-rest) 0 0 round ${radius.full})`,
      ":dir(rtl)": `inset(0 0 0 var(--wlkr-progress-rest) round ${radius.full})`,
    },
  },
  rest: (rest: string) => ({ "--wlkr-progress-rest": rest }),
  indeterminate: {
    "--wlkr-progress-travel": { default: local.travel, ":dir(rtl)": local.travelRtl },
    position: "absolute",
    insetInlineStart: 0,
    inlineSize: { default: local.sweepWidth, [media.reducedMotion]: "100%" },
    backgroundColor: { default: color.actionPrimary, [media.reducedMotion]: "transparent" },
    backgroundImage: { default: null, [media.reducedMotion]: local.stripes },
    animationName: { default: sweep, [media.reducedMotion]: "none" },
    animationDuration: local.sweepCycle,
    animationTimingFunction: ease.inOut,
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
})

const sizes = {
  xs: { root: styles.rootXs, readout: styles.readoutXs },
  sm: { root: styles.rootSm, readout: styles.readoutSm },
  default: { root: styles.rootMd, readout: styles.readoutMd },
  lg: { root: styles.rootLg, readout: styles.readoutLg },
} as const

/** A plain progress bar with a label and a readable value, determinate or sweeping while the total is unknown. */
export function Progress({ label, value, max = 100, valueText, size = "default", hideLabel, announce, className, xstyle, ...props }: ProgressProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100
  const current = typeof value === "number" && Number.isFinite(value) ? Math.min(Math.max(value, 0), limit) : undefined
  const indeterminate = current === undefined
  const readout = valueText ?? (indeterminate ? "In progress" : `${current} of ${limit} complete`)
  const step = sizes[size] ?? sizes.default
  const sx = stylex.props(styles.root, step.root, xstyle)

  return (
    <div {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className}>
      <div {...stylex.props(styles.readout, step.readout)}>
        {!hideLabel && <span {...stylex.props(styles.label)} aria-hidden="true">{label}</span>}
        <span {...stylex.props(styles.value)} aria-live={announce ? "polite" : undefined} aria-hidden={announce ? undefined : true}>{readout}</span>
      </div>
      <div
        {...stylex.props(styles.track)}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={current}
        aria-valuetext={readout}
      >
        <span {...stylex.props(styles.fill, indeterminate ? styles.indeterminate : [styles.determinate, styles.rest(`${100 - current / limit * 100}%`)])} />
      </div>
    </div>
  )
}
