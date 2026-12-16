import type * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, media, radius, space } from "./tokens.stylex"

export type SkeletonProps = Omit<React.ComponentProps<"span">, "children" | "style"> & {
  variant?: "block" | "text" | "circle"
  animate?: boolean
  /** Where the placeholder sits and how wide it is: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Skeleton has. Everything else comes from the tokens. */
const local = {
  /** One slow breath in and out. */
  cycle: `calc(${duration.slower} * 3)`,
  /** The faintest point of the pulse. */
  dim: 0.55,
}

const pulse = stylex.keyframes({ "50%": { opacity: local.dim } })

const styles = stylex.create({
  root: {
    display: "block",
    maxInlineSize: "100%",
    minBlockSize: space[2],
    borderRadius: radius.md,
    backgroundColor: color.fillSecondary,
  },
  block: { blockSize: space[16] },
  text: { blockSize: control.textMd, borderRadius: radius.xs },
  circle: { flex: "none", inlineSize: control.hMd, blockSize: control.hMd, borderRadius: radius.full },
  animate: {
    animationName: { default: pulse, [media.reducedMotion]: "none" },
    animationDuration: local.cycle,
    animationTimingFunction: ease.inOut,
    animationIterationCount: "infinite",
  },
})

/** A loading placeholder in block, text and circle shapes, with a pulse that reduced motion turns off. */
export function Skeleton({ variant = "block", animate = true, className, xstyle, ...props }: SkeletonProps) {
  const sx = stylex.props(styles.root, styles[variant] ?? styles.block, animate && styles.animate, xstyle)
  return <span {...props} {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} aria-hidden="true" />
}
