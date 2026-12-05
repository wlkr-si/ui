"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

export type NumberInputSize = "xs" | "sm" | "default" | "lg"
export type NumberInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "size" | "type" | "min" | "max" | "step" | "prefix" | "role" | "children" | "dangerouslySetInnerHTML"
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
}

const styles = `
.wlkr-number-input {
  --wlkr-number-input-ch: 1ch;
  --wlkr-number-input-chars: 1;
  --wlkr-number-input-height: var(--wlkr-control-h-md);
  --wlkr-number-input-text: var(--wlkr-control-text-md);
  --wlkr-number-input-icon: var(--wlkr-control-icon-md);
  --wlkr-number-input-px: var(--wlkr-control-px-md);
  --wlkr-number-input-width: calc(var(--wlkr-space-20) * 2);
  box-sizing: border-box;
  display: inline-flex;
  align-items: stretch;
  inline-size: var(--wlkr-number-input-width);
  max-inline-size: 100%;
  min-inline-size: 0;
  block-size: var(--wlkr-number-input-height);
  overflow: hidden;
  border: var(--wlkr-control-border) solid var(--wlkr-border-default);
  border-radius: var(--wlkr-radius-md);
  background: var(--wlkr-surface-raised);
  color: var(--wlkr-content-primary);
  font-family: inherit;
  font-size: var(--wlkr-number-input-text);
  line-height: 1.2;
  transition: border-color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-number-input[data-size=xs] {
  --wlkr-number-input-height: var(--wlkr-control-h-xs);
  --wlkr-number-input-text: var(--wlkr-control-text-xs);
  --wlkr-number-input-icon: var(--wlkr-control-icon-xs);
  --wlkr-number-input-px: var(--wlkr-control-px-xs);
}
.wlkr-number-input[data-size=sm] {
  --wlkr-number-input-height: var(--wlkr-control-h-sm);
  --wlkr-number-input-text: var(--wlkr-control-text-sm);
  --wlkr-number-input-icon: var(--wlkr-control-icon-sm);
  --wlkr-number-input-px: var(--wlkr-control-px-sm);
}
.wlkr-number-input[data-size=lg] {
  --wlkr-number-input-height: var(--wlkr-control-h-lg);
  --wlkr-number-input-text: var(--wlkr-control-text-lg);
  --wlkr-number-input-icon: var(--wlkr-control-icon-lg);
  --wlkr-number-input-px: var(--wlkr-control-px-lg);
}
.wlkr-number-input:has(.wlkr-number-input-field:focus-visible) {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-number-input[data-invalid] { border-color: var(--wlkr-danger); }
.wlkr-number-input[data-disabled] { opacity: var(--wlkr-disabled-opacity); cursor: not-allowed; }
.wlkr-number-input-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--wlkr-space-1);
  min-inline-size: 0;
  padding-inline: var(--wlkr-number-input-px);
  overflow: hidden;
  cursor: text;
}
.wlkr-number-input[data-disabled] .wlkr-number-input-body { cursor: not-allowed; }
.wlkr-number-input-field {
  box-sizing: content-box;
  inline-size: calc(var(--wlkr-number-input-chars) * var(--wlkr-number-input-ch));
  max-inline-size: 100%;
  min-inline-size: 0;
  block-size: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font-family: var(--wlkr-font-mono);
  font-size: inherit;
  font-variant-numeric: tabular-nums;
  line-height: inherit;
  text-align: center;
  appearance: none;
}
.wlkr-number-input-field::placeholder { color: var(--wlkr-content-tertiary); opacity: 1; }
.wlkr-number-input-field:disabled { cursor: not-allowed; }
.wlkr-number-input-affix {
  flex: none;
  color: var(--wlkr-content-tertiary);
  white-space: nowrap;
  user-select: none;
}
.wlkr-number-input-step {
  flex: none;
  display: inline-grid;
  place-items: center;
  inline-size: calc(var(--wlkr-number-input-height) - var(--wlkr-control-border) * 2);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--wlkr-content-secondary);
  font-family: inherit;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  transition: background-color var(--wlkr-duration-fast) var(--wlkr-ease-out), color var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-number-input-step[data-direction=down] { border-inline-end: var(--wlkr-control-border) solid var(--wlkr-border-default); }
.wlkr-number-input-step[data-direction=up] { border-inline-start: var(--wlkr-control-border) solid var(--wlkr-border-default); }
.wlkr-number-input-step svg {
  inline-size: var(--wlkr-number-input-icon);
  block-size: var(--wlkr-number-input-icon);
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out), opacity var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-number-input-step:focus-visible {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: calc(var(--wlkr-focus-width) * -1);
}
.wlkr-number-input-step:active:not(:disabled) { background: var(--wlkr-fill-active); color: var(--wlkr-content-primary); }
.wlkr-number-input-step:active:not(:disabled) svg { transform: scale(var(--wlkr-press-scale)); }
.wlkr-number-input-step:disabled { cursor: not-allowed; }
.wlkr-number-input-step:disabled svg { opacity: var(--wlkr-disabled-opacity); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-number-input:not([data-disabled], [data-invalid]):hover { border-color: var(--wlkr-border-strong); }
  .wlkr-number-input-step:hover:not(:disabled, :active) { background: var(--wlkr-fill-hover); color: var(--wlkr-content-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-number-input, .wlkr-number-input-step, .wlkr-number-input-step svg { transition: none; }
  .wlkr-number-input-step:active:not(:disabled) svg { transform: none; }
}
`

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
  style,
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

  return <>
    <style href="wlkr-number-input" precedence="default">{styles}</style>
    <div
      className={cn("wlkr-number-input", className)}
      data-size={size}
      data-disabled={disabled || undefined}
      data-invalid={invalid || undefined}
    >
      <button
        type="button"
        tabIndex={-1}
        className="wlkr-number-input-step"
        data-direction="down"
        aria-label={decrementLabel}
        disabled={locked || atMin}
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
        <Minus aria-hidden="true" />
      </button>
      <div
        className="wlkr-number-input-body"
        onMouseDown={(event) => {
          if (event.target instanceof HTMLInputElement || disabled) return
          event.preventDefault()
          event.currentTarget.querySelector("input")?.focus()
        }}
      >
        {prefix && <span className="wlkr-number-input-affix" aria-hidden="true">{prefix}</span>}
        <input
          autoComplete="off"
          spellCheck={false}
          inputMode="decimal"
          {...props}
          className="wlkr-number-input-field"
          style={{ ...style, "--wlkr-number-input-chars": chars } as React.CSSProperties}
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
        {suffix && <span className="wlkr-number-input-affix" aria-hidden="true">{suffix}</span>}
      </div>
      <button
        type="button"
        tabIndex={-1}
        className="wlkr-number-input-step"
        data-direction="up"
        aria-label={incrementLabel}
        disabled={locked || atMax}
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
        <Plus aria-hidden="true" />
      </button>
    </div>
  </>
}
