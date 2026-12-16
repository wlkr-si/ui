"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, focus, media, radius, space, text, weight } from "./tokens.stylex"

export type StepItem = { label: string; description?: string }

export type StepsProps = Omit<React.HTMLAttributes<HTMLElement>, "children" | "aria-label" | "style"> & {
  items: StepItem[]
  /** Zero-based index of the active step. `items.length` or more means every step is complete. */
  current: number
  /** Makes completed steps and the current one buttons that jump back to them. */
  onStepSelect?: (index: number) => void
  /** Lets upcoming steps be selected too. */
  allowForward?: boolean
  /** Horizontal stacks to vertical when its container is narrower than 420px. */
  orientation?: "horizontal" | "vertical"
  /** Accessible name for the list. */
  label?: string
  /** Where the steps sit in their layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type State = "complete" | "current" | "upcoming"

/** Values only Steps has. Everything else comes from the tokens. */
const local = {
  /** Steps that are buttons keep a 44px hit area. */
  hit: "44px",
  marker: "24px",
  /** One row of the rolling face: the marker less its two hairlines. */
  face: "22px",
  tick: "14px",
  lineHeight: "20px",
  tracking: "-.01em",
  /** The connector starts below the marker and stops short of the next one. */
  railInset: "11px",
  railStart: "32px",
  railEnd: "8px",
  rule: "2px",
  ringGap: "4px",
  /** Each connector fills in eight steps over this time, and the face rolls over the same. */
  fill: "450ms",
}

const styles = stylex.create({
  root: { containerName: "wlkr-steps", containerType: "inline-size", display: "block", width: "100%", color: color.contentPrimary },
  list: { display: "flex", flexDirection: "column", margin: 0, padding: 0, listStyle: "none" },
  listAcross: { flexDirection: { default: "column", "@container wlkr-steps (min-width: 420px)": "row" } },
  item: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "minmax(0, max-content)",
    minWidth: 0,
    margin: 0,
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: space[5],
    paddingLeft: 0,
  },
  itemAcross: {
    flex: { default: null, "@container wlkr-steps (min-width: 420px)": "1 1 0" },
    paddingRight: { default: 0, "@container wlkr-steps (min-width: 420px)": space[3] },
    paddingBottom: { default: space[5], "@container wlkr-steps (min-width: 420px)": 0 },
  },
  last: { paddingBottom: 0 },
  track: {
    position: "absolute",
    left: local.railInset,
    top: local.railStart,
    bottom: local.railEnd,
    width: local.rule,
    overflow: "hidden",
    backgroundColor: color.borderDefault,
  },
  trackAcross: {
    left: { default: local.railInset, "@container wlkr-steps (min-width: 420px)": local.railStart },
    right: { default: null, "@container wlkr-steps (min-width: 420px)": local.railEnd },
    top: { default: local.railStart, "@container wlkr-steps (min-width: 420px)": local.railInset },
    bottom: { default: local.railEnd, "@container wlkr-steps (min-width: 420px)": "auto" },
    width: { default: local.rule, "@container wlkr-steps (min-width: 420px)": "auto" },
    height: { default: null, "@container wlkr-steps (min-width: 420px)": local.rule },
  },
  fill: {
    position: "absolute",
    inset: 0,
    backgroundColor: color.contentPrimary,
    transformOrigin: "0 0",
    transform: "scaleY(0)",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.fill,
    transitionTimingFunction: "steps(8, end)",
  },
  filled: { transform: "scaleY(1)" },
  fillAcross: { transform: { default: "scaleY(0)", "@container wlkr-steps (min-width: 420px)": "scaleX(0)" } },
  filledAcross: { transform: { default: "scaleY(1)", "@container wlkr-steps (min-width: 420px)": "scaleX(1)" } },
  delay: (delay: string) => ({ transitionDelay: delay }),

  step: { gridArea: "1 / 1", display: "flex", alignItems: "flex-start", gap: space[3], minWidth: local.hit, minHeight: local.hit },
  stepAcross: {
    flexDirection: { default: null, "@container wlkr-steps (min-width: 420px)": "column" },
    gap: { default: space[3], "@container wlkr-steps (min-width: 420px)": space["2_5"] },
  },
  /** Hovering the button of a step lights its label, through this property. */
  hovered: { "--wlkr-steps-hover": { default: null, "@media (hover: hover)": { default: null, [stylex.when.siblingBefore(":hover")]: color.contentPrimary } } },
  hit: {
    gridArea: "1 / 1",
    position: "relative",
    zIndex: 1,
    minWidth: local.hit,
    minHeight: local.hit,
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
    borderRadius: radius.xs,
    backgroundColor: "transparent",
    cursor: "pointer",
    touchAction: "manipulation",
    WebkitTapHighlightColor: "transparent",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ringGap },
  },
  marker: {
    flex: "none",
    boxSizing: "border-box",
    width: local.marker,
    height: local.marker,
    overflow: "hidden",
    borderWidth: control.border,
    borderStyle: "solid",
    borderColor: color.borderDefault,
    borderRadius: radius.xs,
    color: color.contentSecondary,
    fontSize: text.xs,
    fontWeight: weight.medium,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum"',
    transitionProperty: { default: "background-color, border-color, color", [media.reducedMotion]: "none" },
    transitionDuration: "1ms",
    transitionTimingFunction: "steps(1, end)",
  },
  markerCurrent: { borderColor: color.brand, backgroundColor: color.brand, color: color.brandInk },
  markerComplete: { borderColor: color.contentPrimary, backgroundColor: color.contentPrimary, color: color.surfacePage },
  face: {
    display: "flex",
    flexDirection: "column",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.fill,
    transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
  },
  /** A completed step rolls its number up and out, and the tick in. */
  faceComplete: { transform: `translateY(calc(-1 * ${local.face}))` },
  faceRow: { display: "flex", flex: "none", alignItems: "center", justifyContent: "center", height: local.face },
  tick: { display: "block", width: local.tick, height: local.tick, fill: "currentColor" },
  text: { display: "block", minWidth: 0, paddingTop: space["0_5"] },
  textAcross: { paddingTop: { default: space["0_5"], "@container wlkr-steps (min-width: 420px)": 0 } },
  label: {
    display: "block",
    fontSize: text.md,
    lineHeight: local.lineHeight,
    fontWeight: weight.medium,
    letterSpacing: local.tracking,
    overflowWrap: "anywhere",
    color: `var(--wlkr-steps-hover, ${color.contentSecondary})`,
    transitionProperty: { default: "color", [media.reducedMotion]: "none" },
    transitionDuration: "1ms",
    transitionTimingFunction: "steps(1, end)",
  },
  labelCurrent: { color: color.contentPrimary },
  description: { display: "block", marginTop: space["0_5"], fontSize: text.md, lineHeight: 1.4, color: color.contentSecondary },
  spoken: { position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}
const STEP = 450
const SPOKEN: Record<State, string> = { complete: "Completed: ", current: "Current: ", upcoming: "Not started: " }
const TICK = "M0 3h1v1H0zM1 4h1v1H1zM2 5h1v1H2zM3 4h1v1H3zM4 3h1v1H4zM5 2h1v1H5zM6 1h1v1H6z"
const KEYS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

/** A numbered row of steps joined by a line that fills in pixel increments as `current` advances. */
export function Steps({ items, current, onStepSelect, allowForward = false, orientation = "horizontal", label = "Progress", className, xstyle, onKeyDown, ...props }: StepsProps) {
  const list = Array.isArray(items) ? items : []
  const count = list.length
  const requested = Number(current)
  const active = Number.isFinite(requested) ? Math.min(count, Math.max(0, Math.floor(requested))) : 0
  // Remember where the last move started, so the fill and each marker can be timed from it.
  const [motion, setMotion] = React.useState({ active, from: active })
  if (motion.active !== active) setMotion({ active, from: motion.active })
  // Leaving the all-complete state starts at the last real step.
  const from = Math.min(motion.from, Math.max(0, count - 1))
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const id = React.useId()
  const interactive = typeof onStepSelect === "function"
  const enabled = (index: number) => interactive && (index <= active || allowForward)
  const Root = interactive ? "nav" : "div"
  const across = orientation !== "vertical"

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    onKeyDown?.(event)
    const at = buttons.current.indexOf(event.target as HTMLButtonElement)
    if (event.defaultPrevented || at < 0) return
    const order = list.flatMap((_, index) => enabled(index) ? [index] : [])
    const position = order.indexOf(at)
    let target: number | undefined
    if (event.key === "Home") target = order[0]
    else if (event.key === "End") target = order[order.length - 1]
    else if (event.key in KEYS) target = order[Math.min(order.length - 1, Math.max(0, position + KEYS[event.key]))]
    if (target === undefined) return
    event.preventDefault()
    buttons.current[target]?.focus()
  }

  return (
    <Root {...props} aria-label={interactive ? label : undefined} {...withClass(stylex.props(styles.root, xstyle), className)} data-orientation={across ? "horizontal" : "vertical"} onKeyDown={handleKeyDown}>
      <ol {...stylex.props(styles.list, across && styles.listAcross)} aria-label={interactive ? undefined : label}>
        {list.map((item, index) => {
          const state: State = index < active ? "complete" : index === active ? "current" : "upcoming"
          const moved = index >= Math.min(from, active) && index <= Math.max(from, active)
          const fillDelay = Math.max(0, active > from ? index - from : from - 1 - index) * STEP
          const step = state === "current" ? "step" as const : undefined
          const button = enabled(index)
          const last = index === count - 1
          const filled = index < active
          // Each marker changes as the fill reaches it.
          const delay = styles.delay(`${moved ? Math.abs(index - from) * STEP : 0}ms`)
          // The button overlays the step instead of wrapping it, so the marker never remounts and its transitions play.
          return (
            <li key={index} {...stylex.props(styles.item, across && styles.itemAcross, last && styles.last)} data-state={state} aria-current={button ? undefined : step}>
              {!last && <span {...stylex.props(styles.track, across && styles.trackAcross)} aria-hidden="true"><span {...stylex.props(styles.fill, filled && styles.filled, across && (filled ? styles.filledAcross : styles.fillAcross), styles.delay(`${fillDelay}ms`))} /></span>}
              {button && <button ref={node => { buttons.current[index] = node }} type="button" {...stylex.props(stylex.defaultMarker(), styles.hit)} aria-labelledby={`${id}-${index}`} aria-current={step} onClick={() => onStepSelect?.(index)} />}
              <span {...stylex.props(styles.step, across && styles.stepAcross, styles.hovered)} aria-hidden={button || undefined}>
                <span {...stylex.props(styles.marker, state === "current" && styles.markerCurrent, state === "complete" && styles.markerComplete, delay)} aria-hidden="true">
                  <span {...stylex.props(styles.face, state === "complete" && styles.faceComplete, delay)}>
                    <span {...stylex.props(styles.faceRow)}>{index + 1}</span>
                    <span {...stylex.props(styles.faceRow)}><svg {...stylex.props(styles.tick)} viewBox="0 0 7 7" shapeRendering="crispEdges" focusable="false"><path d={TICK} /></svg></span>
                  </span>
                </span>
                <span {...stylex.props(styles.text, across && styles.textAcross)} id={`${id}-${index}`}>
                  <span {...stylex.props(styles.spoken)}>{SPOKEN[state]}</span>
                  <span {...stylex.props(styles.label, state === "current" && styles.labelCurrent, delay)}>{item?.label}</span>
                  {item?.description && <span {...stylex.props(styles.description)}>{item.description}</span>}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    </Root>
  )
}
