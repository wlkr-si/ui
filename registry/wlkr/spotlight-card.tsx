"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"

export type SpotlightCardTone = "brand" | "neutral"
export type SpotlightCardProps = React.ComponentProps<"div"> & {
  tone?: SpotlightCardTone
}
export type SpotlightCardTitleProps = React.ComponentProps<"h3">
export type SpotlightCardDescriptionProps = React.ComponentProps<"p">

const styles = `
.wlkr-spotlight-card {
  --wlkr-spotlight-card-size: 20rem;
  --wlkr-spotlight-card-x: 50%;
  --wlkr-spotlight-card-y: 50%;
  --wlkr-spotlight-card-glow: var(--wlkr-brand);
  box-sizing: border-box;
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: start;
  gap: var(--wlkr-space-2);
  min-inline-size: 0;
  padding: var(--wlkr-space-5);
  color: var(--wlkr-content-primary);
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-xl);
  box-shadow: var(--wlkr-shadow-raised);
  font-family: inherit;
}
.wlkr-spotlight-card[data-tone=neutral] { --wlkr-spotlight-card-glow: var(--wlkr-content-secondary); }
/* The wash sits under the content; the ring is masked down to the hairline so only the border lights up. */
.wlkr-spotlight-card::before,
.wlkr-spotlight-card::after {
  content: "";
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--wlkr-duration-slow) var(--wlkr-ease-out);
}
.wlkr-spotlight-card::before {
  inset: calc(var(--wlkr-control-border) * -1);
  padding: var(--wlkr-control-border);
  background: radial-gradient(circle var(--wlkr-spotlight-card-size) at var(--wlkr-spotlight-card-x) var(--wlkr-spotlight-card-y), var(--wlkr-spotlight-card-glow), transparent);
  mask: linear-gradient(var(--wlkr-content-primary) 0 0) content-box, linear-gradient(var(--wlkr-content-primary) 0 0);
  mask-composite: exclude;
}
.wlkr-spotlight-card::after {
  inset: 0;
  z-index: -1;
  background: radial-gradient(circle var(--wlkr-spotlight-card-size) at var(--wlkr-spotlight-card-x) var(--wlkr-spotlight-card-y), var(--wlkr-fill-hover), transparent);
}
.wlkr-spotlight-card-title {
  margin: 0;
  color: var(--wlkr-content-primary);
  font-size: var(--wlkr-text-md);
  font-weight: var(--wlkr-weight-semibold);
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.wlkr-spotlight-card-description {
  margin: 0;
  color: var(--wlkr-content-secondary);
  font-size: var(--wlkr-text-sm);
  line-height: 1.5;
  overflow-wrap: anywhere;
}
@media (hover: hover) and (pointer: fine) {
  .wlkr-spotlight-card:hover::before,
  .wlkr-spotlight-card:hover::after {
    opacity: 1;
    transition-duration: var(--wlkr-duration-base);
  }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-spotlight-card::before,
  .wlkr-spotlight-card::after { display: none; transition: none; }
}
`

export function SpotlightCard({ tone = "brand", className, onPointerMove, ...props }: SpotlightCardProps) {
  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    onPointerMove?.(event)
    if (event.pointerType === "touch") return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty("--wlkr-spotlight-card-x", `${event.clientX - rect.left}px`)
    card.style.setProperty("--wlkr-spotlight-card-y", `${event.clientY - rect.top}px`)
  }

  return <>
    <style href="wlkr-spotlight-card" precedence="default">{styles}</style>
    <div {...props} className={cn("wlkr-spotlight-card", className)} data-tone={tone} onPointerMove={handlePointerMove} />
  </>
}

export function SpotlightCardTitle({ className, ...props }: SpotlightCardTitleProps) {
  return <h3 {...props} className={cn("wlkr-spotlight-card-title", className)} />
}

export function SpotlightCardDescription({ className, ...props }: SpotlightCardDescriptionProps) {
  return <p {...props} className={cn("wlkr-spotlight-card-description", className)} />
}
