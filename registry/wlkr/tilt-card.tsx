"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, duration, ease, media, radius, shadow, space } from "./tokens.stylex"

export type TiltCardProps = Omit<React.ComponentProps<"div">, "style"> & {
  /** Largest lean in degrees. */
  max?: number
  /** Adds a soft highlight that follows the pointer. */
  glare?: boolean
  /** Where the card sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only TiltCard has. Everything else comes from the tokens. */
const local = {
  perspective: "900px",
  /** The card rises a little while the pointer is on it. */
  lift: "1.015",
  glareSize: "60%",
}

/** The lean and the glare's centre are written straight to these properties on pointer move, so React never re-renders. */
const lean = `perspective(${local.perspective}) rotateX(var(--wlkr-tilt-card-rx)) rotateY(var(--wlkr-tilt-card-ry))`

/** The pointer handlers set data-active on the card directly, so the active look keys off that attribute. */
const active = ":is([data-active])"

const styles = stylex.create({
  root: {
    "--wlkr-tilt-card-rx": "0deg",
    "--wlkr-tilt-card-ry": "0deg",
    "--wlkr-tilt-card-gx": "50%",
    "--wlkr-tilt-card-gy": "50%",
    boxSizing: "border-box",
    position: "relative",
    overflow: "hidden",
    padding: space[5],
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: radius.xl,
    backgroundColor: color.surfaceRaised,
    boxShadow: { default: shadow.raised, [active]: shadow.overlay },
    color: color.contentPrimary,
    fontFamily: "inherit",
    transform: { default: lean, [active]: `${lean} scale(${local.lift})`, [media.reducedMotion]: "none" },
    transitionProperty: { default: "transform, box-shadow", [media.reducedMotion]: "none" },
    // The lean follows the pointer almost at once and settles back slowly.
    transitionDuration: { default: `${duration.slow}, ${duration.base}`, [active]: `${duration.instant}, ${duration.base}` },
    transitionTimingFunction: ease.out,
    willChange: "transform",
  },
  glare: {
    position: "absolute",
    inset: 0,
    display: { default: null, [media.reducedMotion]: "none" },
    borderRadius: "inherit",
    backgroundImage: `radial-gradient(circle at var(--wlkr-tilt-card-gx) var(--wlkr-tilt-card-gy), ${color.fillActive}, transparent ${local.glareSize})`,
    // The glare is the card's own child, so it reads the card's data-active.
    opacity: { default: 0, ":is([data-active] > *)": 1 },
    pointerEvents: "none",
    transitionProperty: "opacity",
    transitionDuration: duration.base,
    transitionTimingFunction: ease.out,
  },
})

/** A raised card that leans toward the mouse and catches a little light. */
export function TiltCard({ max = 8, glare = true, className, xstyle, children, onPointerMove, onPointerLeave, ...props }: TiltCardProps) {
  const sx = stylex.props(styles.root, xstyle)
  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      onPointerMove={event => {
        onPointerMove?.(event)
        if (event.pointerType !== "mouse") return
        const card = event.currentTarget
        const box = card.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width
        const y = (event.clientY - box.top) / box.height
        card.style.setProperty("--wlkr-tilt-card-rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`)
        card.style.setProperty("--wlkr-tilt-card-ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`)
        card.style.setProperty("--wlkr-tilt-card-gx", `${(x * 100).toFixed(1)}%`)
        card.style.setProperty("--wlkr-tilt-card-gy", `${(y * 100).toFixed(1)}%`)
        card.dataset.active = ""
      }}
      onPointerLeave={event => {
        onPointerLeave?.(event)
        const card = event.currentTarget
        card.style.setProperty("--wlkr-tilt-card-rx", "0deg")
        card.style.setProperty("--wlkr-tilt-card-ry", "0deg")
        delete card.dataset.active
      }}
    >
      {children}
      {glare && <span {...stylex.props(styles.glare)} aria-hidden="true" />}
    </div>
  )
}
