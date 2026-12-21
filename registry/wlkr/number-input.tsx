"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, control, disabled as faded, duration, ease, focus, font, media, press, radius, space } from "./tokens.stylex"

export type NumberInputSize = "xs" | "sm" | "default" | "lg"
export type NumberInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type" | "min" | "max" | "step" | "prefix" | "role" | "children" | "dangerouslySetInnerHTML" | "style"
> & {
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  min?: number
  max?: number
  step?: number
  size?: NumberInputSize
  prefix?: string
  suffix?: string
  decrementLabel?: string
  incrementLabel?: string
  /** Where the control sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

const styles = stylex.create({
  root: {
    boxSizing: "border-box",
    display: "inline-flex",
    alignItems: "stretch",
    inlineSize: `calc(${space[20]} * 2)`,
    maxInlineSize: "100%",
    minInlineSize: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: radius.md,
    // The outline tints while the field inside has keyboard focus.
    backgroundColor: { default: "transparent", [stylex.when.descendant(":focus-visible")]: color.fillHover },
    boxShadow: { default: null, [stylex.when.descendant(":focus-visible")]: `0 0 0 ${space["1_5"]} ${color.fillHover}` },
    color: color.contentPrimary,
    fontFamily: "inherit",
    lineHeight: 1.2,
    transitionProperty: { default: "background-color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  xs: { "--wlkr-icon-size": control.iconXs, blockSize: control.hXs },
  sm: { "--wlkr-icon-size": control.iconSm, blockSize: control.hSm },
  md: { "--wlkr-icon-size": control.iconMd, blockSize: control.hMd },
  lg: { "--wlkr-icon-size": control.iconLg, blockSize: control.hLg },
  /** An enabled, valid field tints under the pointer, even while focused. */
  hoverable: {
    backgroundColor: {
      default: "transparent",
      [stylex.when.descendant(":focus-visible")]: color.fillHover,
      [media.hover]: { default: null, ":hover": color.fillSubtle },
    },
    boxShadow: {
      default: null,
      [stylex.when.descendant(":focus-visible")]: `0 0 0 ${space["1_5"]} ${color.fillHover}`,
      [media.hover]: { default: null, ":hover": `0 0 0 ${space["1_5"]} ${color.fillSubtle}` },
    },
  },
  /** Keyboard focus still shows over the danger tint. */
  invalid: {
    backgroundColor: { default: color.dangerSubtle, [stylex.when.descendant(":focus-visible")]: color.fillHover },
    boxShadow: {
      default: `0 0 0 ${space["1_5"]} ${color.dangerSubtle}`,
      [stylex.when.descendant(":focus-visible")]: `0 0 0 ${space["1_5"]} ${color.fillHover}`,
    },
  },
  disabled: { opacity: faded.opacity, cursor: "not-allowed" },

  body: {
    flex: "1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space[1],
    minInlineSize: 0,
    overflow: "hidden",
    cursor: "text",
  },
  bodyXs: { paddingInline: control.pxXs },
  bodySm: { paddingInline: control.pxSm },
  bodyMd: { paddingInline: control.pxMd },
  bodyLg: { paddingInline: control.pxLg },
  notAllowed: { cursor: "not-allowed" },
  textXs: { fontSize: control.fieldTextXs },
  textSm: { fontSize: control.fieldTextSm },
  textMd: { fontSize: control.fieldTextMd },
  textLg: { fontSize: control.fieldTextLg },

  field: {
    boxSizing: "content-box",
    maxInlineSize: "100%",
    minInlineSize: 0,
    blockSize: "100%",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: 0,
    outline: "none",
    backgroundColor: "transparent",
    color: "inherit",
    fontFamily: font.mono,
    fontVariantNumeric: "tabular-nums",
    lineHeight: "inherit",
    textAlign: "center",
    appearance: "none",
    "::placeholder": { color: color.contentTertiary, opacity: 1 },
  },
  /** As wide as the text in it plus one character, so the value stays centred. */
  fieldWidth: (chars: number) => ({ inlineSize: `${chars}ch` }),

  affix: {
    flex: "none",
    color: color.contentTertiary,
    whiteSpace: "nowrap",
    userSelect: "none",
  },

  step: {
    position: "relative",
    // The minus and plus icons read this to shrink while their button is pressed.
    "--wlkr-number-input-press": "none",
    flex: "none",
    display: "inline-grid",
    placeItems: "center",
    margin: 0,
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentcolor",
    borderRadius: 0,
    backgroundColor: "transparent",
    color: color.contentSecondary,
    fontFamily: "inherit",
    cursor: "pointer",
    touchAction: "manipulation",
    userSelect: "none",
    transitionProperty: { default: "background-color, color", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": `calc(${focus.width} * -1)` },
    "::before": {
      content: { default: null, [media.coarse]: "''" },
      position: { default: null, [media.coarse]: "absolute" },
      insetBlock: { default: null, [media.coarse]: `max(-1 * (${space[2]}), (100% - ${control.hit}) / 2)` },
    },
  },
  stepDown: {
    borderStartStartRadius: radius.md,
    borderEndStartRadius: radius.md,
    "::before": {
      insetInlineStart: { default: null, [media.coarse]: `calc(${control.border} - ${space[1]})` },
      insetInlineEnd: { default: null, [media.coarse]: 0 },
    },
  },
  stepUp: {
    borderStartEndRadius: radius.md,
    borderEndEndRadius: radius.md,
    "::before": {
      insetInlineStart: { default: null, [media.coarse]: 0 },
      insetInlineEnd: { default: null, [media.coarse]: `calc(${control.border} - ${space[1]})` },
    },
  },
  /** Square with the control height, inside the hairline. */
  stepXs: { inlineSize: `calc(${control.hXs} - ${control.border} * 2)` },
  stepSm: { inlineSize: `calc(${control.hSm} - ${control.border} * 2)` },
  stepMd: { inlineSize: `calc(${control.hMd} - ${control.border} * 2)` },
  stepLg: { inlineSize: `calc(${control.hLg} - ${control.border} * 2)` },
  /** Hover and press only while the step can still move the value. */
  stepEnabled: {
    "--wlkr-number-input-press": { default: "none", ":active": { default: `scale(${press.scale})`, [media.reducedMotion]: "none" } },
    backgroundColor: {
      default: "transparent",
      ":active": color.fillActive,
      [media.hover]: { default: null, ":hover": color.fillHover, ":active": color.fillActive },
    },
    color: {
      default: color.contentSecondary,
      ":active": color.contentPrimary,
      [media.hover]: { default: null, ":hover": color.contentPrimary, ":active": color.contentPrimary },
    },
  },
  stepIcon: {
    inlineSize: "var(--wlkr-icon-size)",
    blockSize: "var(--wlkr-icon-size)",
    transform: "var(--wlkr-number-input-press)",
    transitionProperty: { default: "transform, opacity", [media.reducedMotion]: "none" },
    transitionDuration: duration.fast,
    transitionTimingFunction: ease.out,
  },
  stepIconFaded: { opacity: faded.opacity },
})

const sizeStyle = { xs: styles.xs, sm: styles.sm, default: styles.md, lg: styles.lg } as const
const bodyStyle = { xs: styles.bodyXs, sm: styles.bodySm, default: styles.bodyMd, lg: styles.bodyLg } as const
const textStyle = { xs: styles.textXs, sm: styles.textSm, default: styles.textMd, lg: styles.textLg } as const
const stepStyle = { xs: styles.stepXs, sm: styles.stepSm, default: styles.stepMd, lg: styles.stepLg } as const

const HOLD_DELAY = 400
const HOLD_INTERVAL = 60

function decimals(value: number) {
  const text = String(value)
  if (text.includes("e-")) return Number(text.split("e-")[1])
  const dot = text.indexOf(".")
  return dot < 0 ? 0 : text.length - dot - 1
}

export function NumberInput({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  size = "default",
  prefix,
  suffix,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  className,
  xstyle,
  disabled,
  readOnly,
  placeholder,
  onKeyDown,
  onBlur,
  "aria-invalid": ariaInvalid,
  ...props
}: NumberInputProps) {
  const controlled = value !== undefined
  const [inner, setInner] = React.useState<number | null>(defaultValue)
  const [draft, setDraft] = React.useState<string | null>(null)
  const current: number | null = value !== undefined ? value : inner
  const latest = React.useRef<number | null>(current)
  const stopHold = React.useRef<(() => void) | null>(null)

  React.useEffect(() => { latest.current = current })
  React.useEffect(() => () => { stopHold.current?.() }, [])

  const stepSize = Number.isFinite(step) && step > 0 ? step : 1
  const precision = Math.min(Math.max(decimals(stepSize), min === undefined ? 0 : decimals(min)), 20)
  const locked = Boolean(disabled || readOnly)
  const invalid = ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== "false"
  const display = draft ?? (current === null ? "" : String(current))
  const chars = Math.max(display.length, placeholder?.length ?? 0, 1) + 1

  function clamp(next: number) {
    let bounded = next
    if (min !== undefined && bounded < min) bounded = min
    if (max !== undefined && bounded > max) bounded = max
    return Number(bounded.toFixed(precision))
  }

  function commit(next: number | null) {
    const previous = latest.current
    latest.current = next
    if (next === previous) return false
    if (!controlled) setInner(next)
    onValueChange?.(next)
    return true
  }

  /** Moves the value by whole steps and reports whether it changed. */
  function nudge(direction: 1 | -1, factor = 1) {
    const base = latest.current
    setDraft(null)
    return commit(clamp(base === null ? min ?? 0 : base + direction * stepSize * factor))
  }

  function release() {
    stopHold.current?.()
    stopHold.current = null
  }

  function hold(direction: 1 | -1, event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || locked) return
    release()
    if (!nudge(direction)) return
    let interval: number | undefined
    const delay = window.setTimeout(() => {
      interval = window.setInterval(() => { if (!nudge(direction)) release() }, HOLD_INTERVAL)
    }, HOLD_DELAY)
    stopHold.current = () => {
      window.clearTimeout(delay)
      window.clearInterval(interval)
    }
  }

  const atMin = current !== null && min !== undefined && current <= min
  const atMax = current !== null && max !== undefined && current >= max

  const downBlocked = locked || atMin
  const upBlocked = locked || atMax
  const sx = stylex.props(
    styles.root,
    sizeStyle[size],
    !disabled && !invalid && styles.hoverable,
    invalid && styles.invalid,
    disabled && styles.disabled,
    xstyle,
  )

  return <div {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} data-size={size}>
    <button
      type="button"
      tabIndex={-1}
      {...stylex.props(styles.step, styles.stepDown, stepStyle[size], downBlocked ? styles.notAllowed : styles.stepEnabled)}
      data-direction="down"
      aria-label={decrementLabel}
      disabled={downBlocked}
      onPointerDown={(event) => hold(-1, event)}
      onPointerUp={() => release()}
      onPointerLeave={() => release()}
      onPointerCancel={() => release()}
      onBlur={() => release()}
      onContextMenu={() => release()}
      onMouseDown={(event) => event.preventDefault()}
      // Pointer presses are handled above; this answers keyboard and assistive-technology activation.
      onClick={(event) => { if (event.detail === 0 && !locked) nudge(-1) }}
    >
      <Minus aria-hidden="true" {...stylex.props(styles.stepIcon, downBlocked && styles.stepIconFaded)} />
    </button>
    <div
      {...stylex.props(styles.body, bodyStyle[size], textStyle[size], disabled && styles.notAllowed)}
      onMouseDown={(event) => {
        if (event.target instanceof HTMLInputElement || disabled) return
        event.preventDefault()
        event.currentTarget.querySelector("input")?.focus()
      }}
    >
      {prefix && <span {...stylex.props(styles.affix)} aria-hidden="true">{prefix}</span>}
      <input
        autoComplete="off"
        spellCheck={false}
        inputMode="decimal"
        {...props}
        {...stylex.props(stylex.defaultMarker(), styles.field, textStyle[size], styles.fieldWidth(chars), disabled && styles.notAllowed)}
        type="text"
        role="spinbutton"
        aria-valuenow={current ?? undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={current === null ? undefined : [prefix, String(current), suffix && " " + suffix].filter(Boolean).join("")}
        aria-invalid={ariaInvalid}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        value={display}
        onChange={(event) => {
          const raw = event.target.value
          setDraft(raw)
          const text = raw.trim().replace(",", ".")
          if (text === "") { commit(null); return }
          const parsed = Number(text)
          if (Number.isFinite(parsed)) commit(parsed)
        }}
        onBlur={(event) => {
          setDraft(null)
          if (latest.current !== null) commit(clamp(latest.current))
          onBlur?.(event)
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.defaultPrevented || locked) return
          const factor = event.shiftKey ? 10 : 1
          if (event.key === "ArrowUp") { event.preventDefault(); nudge(1, factor) }
          else if (event.key === "ArrowDown") { event.preventDefault(); nudge(-1, factor) }
          else if (event.key === "PageUp") { event.preventDefault(); nudge(1, 10) }
          else if (event.key === "PageDown") { event.preventDefault(); nudge(-1, 10) }
          else if (event.key === "Home" && min !== undefined) { event.preventDefault(); setDraft(null); commit(clamp(min)) }
          else if (event.key === "End" && max !== undefined) { event.preventDefault(); setDraft(null); commit(clamp(max)) }
        }}
      />
      {suffix && <span {...stylex.props(styles.affix)} aria-hidden="true">{suffix}</span>}
    </div>
    <button
      type="button"
      tabIndex={-1}
      {...stylex.props(styles.step, styles.stepUp, stepStyle[size], upBlocked ? styles.notAllowed : styles.stepEnabled)}
      data-direction="up"
      aria-label={incrementLabel}
      disabled={upBlocked}
      onPointerDown={(event) => hold(1, event)}
      onPointerUp={() => release()}
      onPointerLeave={() => release()}
      onPointerCancel={() => release()}
      onBlur={() => release()}
      onContextMenu={() => release()}
      onMouseDown={(event) => event.preventDefault()}
      // Pointer presses are handled above; this answers keyboard and assistive-technology activation.
      onClick={(event) => { if (event.detail === 0 && !locked) nudge(1) }}
    >
      <Plus aria-hidden="true" {...stylex.props(styles.stepIcon, upBlocked && styles.stepIconFaded)} />
    </button>
  </div>
}
