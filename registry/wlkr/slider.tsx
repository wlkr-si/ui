"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type SliderSize = "xs" | "sm" | "default" | "lg"
export type SliderProps = Omit<React.ComponentProps<"input">, "type" | "size" | "value" | "defaultValue" | "min" | "max" | "step" | "children" | "dangerouslySetInnerHTML"> & {
  label?: string
  showValue?: boolean
  format?: (value: number) => string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  size?: SliderSize
}

const styles = `
.wlkr-slider {
  --wlkr-slider-hover-scale: 1.1;
  --wlkr-slider-press-scale: 1.2;
  --wlkr-slider-fill: 0%;
  --wlkr-slider-toward: to right;
  --wlkr-slider-edge: left;
  --wlkr-slider-height: var(--wlkr-control-h-md);
  --wlkr-slider-gap: var(--wlkr-control-gap-md);
  --wlkr-slider-text: var(--wlkr-control-text-md);
  --wlkr-slider-thumb: var(--wlkr-space-4);
  --wlkr-slider-track: var(--wlkr-space-1);
  box-sizing: border-box;
  display: grid;
  align-content: center;
  gap: var(--wlkr-slider-gap);
  min-block-size: var(--wlkr-slider-height);
  inline-size: 100%;
  min-inline-size: 0;
  font-family: inherit;
}
.wlkr-slider:dir(rtl) {
  --wlkr-slider-toward: to left;
  --wlkr-slider-edge: right;
}
.wlkr-slider[data-size=xs] {
  --wlkr-slider-height: var(--wlkr-control-h-xs);
  --wlkr-slider-gap: var(--wlkr-control-gap-xs);
  --wlkr-slider-text: var(--wlkr-control-text-xs);
  --wlkr-slider-thumb: var(--wlkr-space-3);
}
.wlkr-slider[data-size=sm] {
  --wlkr-slider-height: var(--wlkr-control-h-sm);
  --wlkr-slider-gap: var(--wlkr-control-gap-sm);
  --wlkr-slider-text: var(--wlkr-control-text-sm);
  --wlkr-slider-thumb: calc(var(--wlkr-space-3) + 2px);
}
.wlkr-slider[data-size=lg] {
  --wlkr-slider-height: var(--wlkr-control-h-lg);
  --wlkr-slider-gap: var(--wlkr-control-gap-lg);
  --wlkr-slider-text: var(--wlkr-control-text-lg);
  --wlkr-slider-thumb: var(--wlkr-space-5);
  --wlkr-slider-track: var(--wlkr-space-1_5);
}
.wlkr-slider[data-disabled] { opacity: var(--wlkr-disabled-opacity); }
.wlkr-slider-readout {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--wlkr-space-0_5) var(--wlkr-space-2);
  font-size: var(--wlkr-slider-text);
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.wlkr-slider-label { color: var(--wlkr-content-primary); font-weight: var(--wlkr-weight-medium); }
.wlkr-slider-value {
  margin-inline-start: auto;
  color: var(--wlkr-content-secondary);
  font-family: var(--wlkr-font-mono);
  font-variant-numeric: tabular-nums;
}
/* The native range input keeps the keyboard, touch and form behaviour; only its track and thumb are redrawn. */
.wlkr-slider-input {
  box-sizing: border-box;
  appearance: none;
  -webkit-appearance: none;
  display: block;
  inline-size: 100%;
  block-size: calc(var(--wlkr-slider-thumb) + var(--wlkr-space-1));
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font-family: inherit;
  cursor: pointer;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.wlkr-slider-input:disabled { cursor: not-allowed; }
.wlkr-slider-input:focus-visible { outline: none; }
/* The fill runs between the two thumb centres, so its end always sits under the middle of the thumb. */
.wlkr-slider-input::-webkit-slider-runnable-track {
  box-sizing: border-box;
  inline-size: 100%;
  block-size: var(--wlkr-slider-track);
  border: 0;
  border-radius: var(--wlkr-radius-full);
  background:
    linear-gradient(var(--wlkr-action-primary), var(--wlkr-action-primary)) var(--wlkr-slider-edge) center / calc(var(--wlkr-slider-thumb) / 2) 100% no-repeat,
    linear-gradient(var(--wlkr-slider-toward), var(--wlkr-action-primary) var(--wlkr-slider-fill), transparent var(--wlkr-slider-fill)) center / calc(100% - var(--wlkr-slider-thumb)) 100% no-repeat,
    var(--wlkr-fill-secondary);
}
.wlkr-slider-input::-moz-range-track {
  box-sizing: border-box;
  inline-size: 100%;
  block-size: var(--wlkr-slider-track);
  border: 0;
  border-radius: var(--wlkr-radius-full);
  background:
    linear-gradient(var(--wlkr-action-primary), var(--wlkr-action-primary)) var(--wlkr-slider-edge) center / calc(var(--wlkr-slider-thumb) / 2) 100% no-repeat,
    linear-gradient(var(--wlkr-slider-toward), var(--wlkr-action-primary) var(--wlkr-slider-fill), transparent var(--wlkr-slider-fill)) center / calc(100% - var(--wlkr-slider-thumb)) 100% no-repeat,
    var(--wlkr-fill-secondary);
}
.wlkr-slider-input::-webkit-slider-thumb {
  box-sizing: border-box;
  appearance: none;
  -webkit-appearance: none;
  margin-block-start: calc((var(--wlkr-slider-track) - var(--wlkr-slider-thumb)) / 2);
  inline-size: var(--wlkr-slider-thumb);
  block-size: var(--wlkr-slider-thumb);
  border: 2px solid var(--wlkr-action-primary);
  border-radius: var(--wlkr-radius-full);
  background: var(--wlkr-surface-raised);
  box-shadow: var(--wlkr-shadow-raised);
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-slider-input:focus-visible::-webkit-slider-thumb {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-slider-input:active:not(:disabled)::-webkit-slider-thumb { transform: scale(var(--wlkr-slider-press-scale)); }
.wlkr-slider-input::-moz-range-thumb {
  box-sizing: border-box;
  appearance: none;
  inline-size: var(--wlkr-slider-thumb);
  block-size: var(--wlkr-slider-thumb);
  border: 2px solid var(--wlkr-action-primary);
  border-radius: var(--wlkr-radius-full);
  background: var(--wlkr-surface-raised);
  box-shadow: var(--wlkr-shadow-raised);
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-slider-input:focus-visible::-moz-range-thumb {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-slider-input:active:not(:disabled)::-moz-range-thumb { transform: scale(var(--wlkr-slider-press-scale)); }
@media (hover: hover) and (pointer: fine) {
  .wlkr-slider-input:hover:not(:disabled, :active)::-webkit-slider-thumb { transform: scale(var(--wlkr-slider-hover-scale)); }
  .wlkr-slider-input:hover:not(:disabled, :active)::-moz-range-thumb { transform: scale(var(--wlkr-slider-hover-scale)); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-slider-input::-webkit-slider-thumb { transition: none; }
  .wlkr-slider-input:hover:not(:disabled)::-webkit-slider-thumb, .wlkr-slider-input:active:not(:disabled)::-webkit-slider-thumb { transform: none; }
  .wlkr-slider-input::-moz-range-thumb { transition: none; }
  .wlkr-slider-input:hover:not(:disabled)::-moz-range-thumb, .wlkr-slider-input:active:not(:disabled)::-moz-range-thumb { transform: none; }
}
`

export function Slider({ label, showValue, format, value, defaultValue, onValueChange, onChange, min = 0, max = 100, step = 1, size = "default", disabled, id, className, ...props }: SliderProps) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const [internal, setInternal] = React.useState(defaultValue ?? min)
  const span = max - min
  const raw = value ?? internal
  const current = span > 0 && Number.isFinite(raw) ? Math.min(Math.max(raw, min), max) : min
  const fill = span > 0 ? (current - min) / span * 100 : 0
  const text = format ? format(current) : String(current)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.currentTarget.valueAsNumber
    onChange?.(event)
    if (Number.isNaN(next)) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return <>
    <style href="wlkr-slider" precedence="default">{styles}</style>
    <div
      className={cn("wlkr-slider", className)}
      data-size={size}
      data-disabled={disabled || undefined}
      style={{ "--wlkr-slider-fill": fill + "%" } as React.CSSProperties}
    >
      {(label || showValue) && <div className="wlkr-slider-readout">
        {label && <label className="wlkr-slider-label" htmlFor={inputId}>{label}</label>}
        {showValue && <output className="wlkr-slider-value" htmlFor={inputId}>{text}</output>}
      </div>}
      <input
        {...props}
        id={inputId}
        className="wlkr-slider-input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        disabled={disabled}
        aria-valuetext={format ? text : undefined}
        onChange={handleChange}
      />
    </div>
  </>
}
