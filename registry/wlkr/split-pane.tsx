"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type SplitPaneDirection = "horizontal" | "vertical"
export type SplitPaneProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML"> & {
  first: React.ReactNode
  second: React.ReactNode
  direction?: SplitPaneDirection
  defaultSize?: number
  min?: number
  max?: number
  label?: string
  framed?: boolean
  onSizeChange?: (size: number) => void
}

const styles = `
.wlkr-split-pane {
  --wlkr-split-pane-size: 50%;
  box-sizing: border-box;
  display: flex;
  inline-size: 100%;
  block-size: 100%;
  min-inline-size: 0;
  min-block-size: 0;
  color: var(--wlkr-content-primary);
  font-family: inherit;
}
.wlkr-split-pane[data-direction=vertical] { flex-direction: column; }
.wlkr-split-pane[data-framed] {
  overflow: hidden;
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-xl);
  box-shadow: var(--wlkr-shadow-raised);
}
.wlkr-split-pane[data-dragging] { user-select: none; }
.wlkr-split-pane-panel {
  box-sizing: border-box;
  min-inline-size: 0;
  min-block-size: 0;
  overflow: auto;
}
.wlkr-split-pane-panel[data-panel=first] { flex: 0 0 var(--wlkr-split-pane-size); }
.wlkr-split-pane-panel[data-panel=second] { flex: 1 1 0; }
/* The divider is a hairline; ::before widens the grab area and ::after is the grip pill. */
.wlkr-split-pane-divider {
  position: relative;
  z-index: var(--wlkr-z-raised);
  flex: 0 0 var(--wlkr-control-border);
  align-self: stretch;
  background: var(--wlkr-border-default);
  cursor: col-resize;
  touch-action: none;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-split-pane[data-direction=vertical] > .wlkr-split-pane-divider { cursor: row-resize; }
.wlkr-split-pane-divider::before {
  content: "";
  position: absolute;
  inset-block: 0;
  inset-inline: calc(var(--wlkr-space-1_5) * -1);
}
.wlkr-split-pane[data-direction=vertical] > .wlkr-split-pane-divider::before {
  inset-inline: 0;
  inset-block: calc(var(--wlkr-space-1_5) * -1);
}
.wlkr-split-pane-divider::after {
  content: "";
  box-sizing: border-box;
  position: absolute;
  inset-inline: calc(var(--wlkr-space-0_5) * -1);
  inset-block: calc(50% - var(--wlkr-space-4));
  background: var(--wlkr-surface-raised);
  border: var(--wlkr-control-border) solid var(--wlkr-border-strong);
  border-radius: var(--wlkr-radius-full);
  opacity: 0;
  transition: opacity var(--wlkr-duration-fast) var(--wlkr-ease-out), border-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-split-pane[data-direction=vertical] > .wlkr-split-pane-divider::after {
  inset-block: calc(var(--wlkr-space-0_5) * -1);
  inset-inline: calc(50% - var(--wlkr-space-4));
}
.wlkr-split-pane-divider:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-split-pane-divider:focus-visible::after,
.wlkr-split-pane-divider[data-dragging]::after { opacity: 1; }
.wlkr-split-pane-divider[data-dragging] { background: var(--wlkr-action-primary); }
.wlkr-split-pane-divider[data-dragging]::after { border-color: var(--wlkr-action-primary); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-split-pane-divider:hover:not([data-dragging]) { background: var(--wlkr-border-strong); }
  .wlkr-split-pane-divider:hover::after { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-split-pane-divider,
  .wlkr-split-pane-divider::after { transition: none; }
}
`

export function SplitPane({
  first,
  second,
  direction = "horizontal",
  defaultSize = 50,
  min = 20,
  max = 80,
  label = "Resize panels",
  framed,
  onSizeChange,
  className,
  style,
  ...props
}: SplitPaneProps) {
  const low = Math.max(0, Math.min(min, max))
  const high = Math.min(100, Math.max(min, max))
  const clamp = (value: number) => Math.min(Math.max(Number.isFinite(value) ? value : low, low), high)
  const horizontal = direction === "horizontal"

  const panelId = React.useId()
  const [size, setSize] = React.useState(() => clamp(defaultSize))
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef<{ pointer: number; size: number } | null>(null)
  const current = clamp(size)

  function resize(next: number) {
    const value = clamp(next)
    if (value === current) return
    setSize(value)
    onSizeChange?.(value)
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { pointer: horizontal ? event.clientX : event.clientY, size: current }
    setDragging(true)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const start = drag.current
    const root = event.currentTarget.parentElement
    if (!start || !root) return
    const rect = root.getBoundingClientRect()
    const extent = horizontal ? rect.width : rect.height
    if (extent <= 0) return
    const travel = ((horizontal ? event.clientX : event.clientY) - start.pointer) / extent * 100
    const rtl = horizontal && getComputedStyle(root).direction === "rtl"
    resize(start.size + (rtl ? -travel : travel))
  }

  function handlePointerEnd() {
    drag.current = null
    setDragging(false)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 10 : 2
    const rtl = horizontal && getComputedStyle(event.currentTarget).direction === "rtl"
    const back = horizontal ? (rtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp"
    const forward = horizontal ? (rtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown"
    if (event.key === back) resize(current - step)
    else if (event.key === forward) resize(current + step)
    else if (event.key === "Home") resize(low)
    else if (event.key === "End") resize(high)
    else return
    event.preventDefault()
  }

  return <>
    <style href="wlkr-split-pane" precedence="default">{styles}</style>
    <div
      {...props}
      className={cn("wlkr-split-pane", className)}
      data-direction={direction}
      data-framed={framed || undefined}
      data-dragging={dragging || undefined}
      style={{ ...style, "--wlkr-split-pane-size": `${current}%` } as React.CSSProperties}
    >
      <div id={panelId} className="wlkr-split-pane-panel" data-panel="first">{first}</div>
      <div
        className="wlkr-split-pane-divider"
        role="separator"
        tabIndex={0}
        aria-label={label}
        aria-controls={panelId}
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(current)}
        aria-valuemin={Math.round(low)}
        aria-valuemax={Math.round(high)}
        data-dragging={dragging || undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
        onDoubleClick={() => resize(defaultSize)}
        onKeyDown={handleKeyDown}
      />
      <div className="wlkr-split-pane-panel" data-panel="second">{second}</div>
    </div>
  </>
}
