"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type TiltCardProps = React.ComponentProps<"div"> & {
  /** Largest lean in degrees. */
  max?: number
  /** Adds a soft highlight that follows the pointer. */
  glare?: boolean
}

const styles = `
.wlkr-tilt-card {
  --wlkr-tilt-card-perspective: 900px;
  --wlkr-tilt-card-lift: 1.015;
  --wlkr-tilt-card-glare-size: 60%;
  --wlkr-tilt-card-rx: 0deg;
  --wlkr-tilt-card-ry: 0deg;
  --wlkr-tilt-card-gx: 50%;
  --wlkr-tilt-card-gy: 50%;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  padding: var(--wlkr-space-5);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-xl);
  background: var(--wlkr-surface-raised);
  box-shadow: var(--wlkr-shadow-raised);
  color: var(--wlkr-content-primary);
  font-family: inherit;
  transform: perspective(var(--wlkr-tilt-card-perspective)) rotateX(var(--wlkr-tilt-card-rx)) rotateY(var(--wlkr-tilt-card-ry));
  transition: transform var(--wlkr-duration-slow) var(--wlkr-ease-out), box-shadow var(--wlkr-duration-base) var(--wlkr-ease-out);
  will-change: transform;
}
.wlkr-tilt-card[data-active] {
  transform: perspective(var(--wlkr-tilt-card-perspective)) rotateX(var(--wlkr-tilt-card-rx)) rotateY(var(--wlkr-tilt-card-ry)) scale(var(--wlkr-tilt-card-lift));
  box-shadow: var(--wlkr-shadow-overlay);
  transition-duration: var(--wlkr-duration-instant), var(--wlkr-duration-base);
}
.wlkr-tilt-card-glare {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at var(--wlkr-tilt-card-gx) var(--wlkr-tilt-card-gy), var(--wlkr-fill-active), transparent var(--wlkr-tilt-card-glare-size));
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--wlkr-duration-base) var(--wlkr-ease-out);
}
.wlkr-tilt-card[data-active] .wlkr-tilt-card-glare { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .wlkr-tilt-card, .wlkr-tilt-card[data-active] { transform: none; transition: none; }
  .wlkr-tilt-card-glare { display: none; }
}
`

export function TiltCard({ max = 8, glare = true, className, children, onPointerMove, onPointerLeave, ...props }: TiltCardProps) {
  return <>
    <style href="wlkr-tilt-card" precedence="default">{styles}</style>
    <div
      {...props}
      className={cn("wlkr-tilt-card", className)}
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
      {glare && <span className="wlkr-tilt-card-glare" aria-hidden="true" />}
    </div>
  </>
}
