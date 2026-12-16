"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, duration, ease, focus, media, radius, shadow, space, z } from "./tokens.stylex"

export type SplitPaneDirection = "horizontal" | "vertical"
export type SplitPaneProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "style"> & {
  first: React.ReactNode
  second: React.ReactNode
  direction?: SplitPaneDirection
  defaultSize?: number
  min?: number
  max?: number
  label?: string
  framed?: boolean
  onSizeChange?: (size: number) => void
  /** Where the panes sit in their layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "flex",
    width: "100%",
    height: "100%",
    minWidth: 0,
    minHeight: 0,
    color: color.contentPrimary,
    fontFamily: "inherit",
  },
  vertical: { flexDirection: "column" },
  framed: {
    overflow: "hidden",
    backgroundColor: color.surfaceRaised,
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    borderRadius: radius.xl,
    boxShadow: shadow.raised,
  },
  dragging: { userSelect: "none" },
  panel: {
    boxSizing: "border-box",
    minWidth: 0,
    minHeight: 0,
    overflow: "auto",
  },
  /** The first panel takes the size the divider sets; the second takes what is left. */
  first: (size: string) => ({ flexGrow: 0, flexShrink: 0, flexBasis: size }),
  second: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  /** The divider is a hairline; ::before widens the grab area and ::after is the grip pill. */
  divider: {
    position: "relative",
    zIndex: z.raised,
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: control.border,
    alignSelf: "stretch",
    backgroundColor: { default: color.borderDefault, [media.hover]: { default: color.borderDefault, ":hover": color.borderStrong } },
    cursor: "col-resize",
    touchAction: "none",
    transitionProperty: { default: "background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": focus.offset },
    "::before": {
      content: "''",
      position: "absolute",
      insetBlock: 0,
      insetInline: `calc(${space["1_5"]} * -1)`,
    },
    "::after": {
      content: "''",
      boxSizing: "border-box",
      position: "absolute",
      insetInline: `calc(${space["0_5"]} * -1)`,
      insetBlock: `calc(50% - ${space[4]})`,
      backgroundColor: color.surfaceRaised,
      borderWidth: control.border,
      borderStyle: "solid",
      borderColor: color.borderStrong,
      borderRadius: radius.full,
      opacity: { default: 0, ":focus-visible": 1, [media.hover]: { default: 0, ":hover": 1, ":focus-visible": 1 } },
      transitionProperty: { default: "opacity, border-color", [media.reducedMotion]: "none" },
      transitionDuration: duration.fast,
      transitionTimingFunction: ease.out,
    },
  },
  dividerVertical: {
    cursor: "row-resize",
    "::before": { insetInline: 0, insetBlock: `calc(${space["1_5"]} * -1)` },
    "::after": { insetBlock: `calc(${space["0_5"]} * -1)`, insetInline: `calc(50% - ${space[4]})` },
  },
  dividerDragging: {
    backgroundColor: color.actionPrimary,
    "::after": { opacity: 1, borderColor: color.actionPrimary },
  },
})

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
  xstyle,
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

  const sx = stylex.props(styles.root, !horizontal && styles.vertical, framed && styles.framed, dragging && styles.dragging, xstyle)
  return (
    <div
      {...props}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-direction={direction}
      data-framed={framed || undefined}
      data-dragging={dragging || undefined}
    >
      <div id={panelId} {...stylex.props(styles.panel, styles.first(`${current}%`))} data-panel="first">{first}</div>
      <div
        {...stylex.props(styles.divider, !horizontal && styles.dividerVertical, dragging && styles.dividerDragging)}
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
      <div {...stylex.props(styles.panel, styles.second)} data-panel="second">{second}</div>
    </div>
  )
}
