"use client"

import { useState } from "react"
import type * as React from "react"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

export type RatingSize = "xs" | "sm" | "default" | "lg"
export type RatingProps = Omit<React.ComponentProps<"div">, "children" | "dangerouslySetInnerHTML" | "defaultValue" | "onChange"> & {
  label: string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  step?: 1 | 0.5
  size?: RatingSize
  readOnly?: boolean
  disabled?: boolean
  clearable?: boolean
  showValue?: boolean
  name?: string
}

const styles = `
.wlkr-rating {
  --wlkr-rating-stroke: 1.5;
  --wlkr-rating-pop-from: 0.7;
  --wlkr-rating-star: var(--wlkr-space-5);
  --wlkr-rating-height: var(--wlkr-control-h-md);
  --wlkr-rating-gap: var(--wlkr-control-gap-md);
  --wlkr-rating-text: var(--wlkr-control-text-md);
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: var(--wlkr-rating-gap);
  min-block-size: var(--wlkr-rating-height);
  font-family: inherit;
  vertical-align: middle;
}
.wlkr-rating[data-size=xs] {
  --wlkr-rating-star: calc(var(--wlkr-space-3) + var(--wlkr-space-0_5));
  --wlkr-rating-height: var(--wlkr-control-h-xs);
  --wlkr-rating-gap: var(--wlkr-control-gap-xs);
  --wlkr-rating-text: var(--wlkr-control-text-xs);
}
.wlkr-rating[data-size=sm] {
  --wlkr-rating-star: var(--wlkr-space-4);
  --wlkr-rating-height: var(--wlkr-control-h-sm);
  --wlkr-rating-gap: var(--wlkr-control-gap-sm);
  --wlkr-rating-text: var(--wlkr-control-text-sm);
}
.wlkr-rating[data-size=lg] {
  --wlkr-rating-star: var(--wlkr-space-6);
  --wlkr-rating-height: var(--wlkr-control-h-lg);
  --wlkr-rating-gap: var(--wlkr-control-gap-lg);
  --wlkr-rating-text: var(--wlkr-control-text-lg);
}
.wlkr-rating[data-disabled] { opacity: var(--wlkr-disabled-opacity); }
.wlkr-rating-stars {
  display: inline-flex;
  align-items: center;
  gap: var(--wlkr-space-0_5);
}
.wlkr-rating-star {
  position: relative;
  display: block;
  flex: none;
  inline-size: var(--wlkr-rating-star);
  block-size: var(--wlkr-rating-star);
  border-radius: var(--wlkr-radius-xs);
}
.wlkr-rating-star:has(.wlkr-rating-hit:focus-visible) {
  outline: var(--wlkr-focus-width) solid var(--wlkr-focus-ring);
  outline-offset: var(--wlkr-focus-offset);
}
.wlkr-rating-glyph {
  position: relative;
  display: block;
  inline-size: 100%;
  block-size: 100%;
  transition: transform var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-rating-glyph[data-pop] { animation: wlkr-rating-pop var(--wlkr-duration-slow) var(--wlkr-ease-spring); }
.wlkr-rating-star:has(.wlkr-rating-hit:active) .wlkr-rating-glyph { transform: scale(var(--wlkr-press-scale)); }
.wlkr-rating-glyph svg {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  stroke-width: var(--wlkr-rating-stroke);
}
.wlkr-rating-base {
  color: var(--wlkr-border-strong);
  fill: var(--wlkr-fill-subtle);
}
/* The filled star sits over the empty one and is clipped to its share of the value, so halves and averages need no extra artwork. */
.wlkr-rating-fill {
  --wlkr-rating-rest: 100%;
  color: var(--wlkr-warning);
  fill: currentColor;
  clip-path: inset(0 var(--wlkr-rating-rest) 0 0);
  transition: clip-path var(--wlkr-duration-fast) var(--wlkr-ease-out);
}
.wlkr-rating-fill:dir(rtl) { clip-path: inset(0 0 0 var(--wlkr-rating-rest)); }
.wlkr-rating-hit {
  position: absolute;
  inset-block: calc((var(--wlkr-rating-star) - var(--wlkr-rating-height)) / 2);
  inset-inline-start: 0;
  inline-size: 100%;
  margin: 0;
  padding: 0;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: inherit;
  outline: none;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.wlkr-rating-hit[data-half] { inline-size: 50%; }
.wlkr-rating-hit[data-half=end] { inset-inline-start: 50%; }
.wlkr-rating-hit:disabled { cursor: default; }
.wlkr-rating-value {
  color: var(--wlkr-content-secondary);
  font-family: var(--wlkr-font-mono);
  font-size: var(--wlkr-rating-text);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}
@keyframes wlkr-rating-pop {
  from { transform: scale(var(--wlkr-rating-pop-from)); }
  to { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .wlkr-rating-glyph { transition: none; }
  .wlkr-rating-glyph[data-pop] { animation: none; }
  .wlkr-rating-star:has(.wlkr-rating-hit:active) .wlkr-rating-glyph { transform: none; }
  .wlkr-rating-fill { transition: none; }
}
`

export function Rating({
  label,
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  step = 1,
  size = "default",
  readOnly,
  disabled,
  clearable,
  showValue,
  name,
  className,
  onKeyDown,
  onPointerLeave,
  ...props
}: RatingProps) {
  const [inner, setInner] = useState(defaultValue)
  const [hover, setHover] = useState<number | null>(null)
  const [pop, setPop] = useState<{ star: number; count: number } | null>(null)

  const limit = Number.isFinite(max) && max >= 1 ? Math.floor(max) : 5
  const raw = value ?? inner
  const current = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), limit) : 0
  const shown = !readOnly && hover !== null ? hover : current
  const values = Array.from({ length: limit / step }, (_, index) => (index + 1) * step)
  const checkedIndex = values.indexOf(current)
  const readout = readOnly || step === 0.5 ? shown.toFixed(1) : String(shown)

  function commit(next: number) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
    if (next > 0) setPop((previous) => ({ star: Math.ceil(next), count: (previous?.count ?? 0) + 1 }))
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || readOnly || disabled) return
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const last = values.length - 1
    const forward = event.key === "ArrowDown" || event.key === (rtl ? "ArrowLeft" : "ArrowRight")
    const backward = event.key === "ArrowUp" || event.key === (rtl ? "ArrowRight" : "ArrowLeft")
    let index: number
    if (forward) index = checkedIndex === -1 || checkedIndex === last ? 0 : checkedIndex + 1
    else if (backward) index = checkedIndex <= 0 ? last : checkedIndex - 1
    else if (event.key === "Home") index = 0
    else if (event.key === "End") index = last
    else return
    const next = values[index]
    if (next === undefined) return
    event.preventDefault()
    commit(next)
    event.currentTarget.querySelector<HTMLElement>(`[data-value="${next}"]`)?.focus()
  }

  return <>
    <style href="wlkr-rating" precedence="default">{styles}</style>
    <div
      {...props}
      className={cn("wlkr-rating", className)}
      data-size={size}
      data-disabled={disabled || undefined}
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `${label}: ${readout} out of ${limit}` : label}
      aria-disabled={!readOnly && disabled ? true : undefined}
      onKeyDown={handleKeyDown}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        setHover(null)
      }}
    >
      <span className="wlkr-rating-stars">
        {Array.from({ length: limit }, (_, index) => {
          const star = index + 1
          const fill = Math.min(Math.max(shown - index, 0), 1)
          const popping = pop?.star === star
          const options = step === 0.5 ? [star - 0.5, star] : [star]
          return (
            <span key={star} className="wlkr-rating-star">
              <span key={popping ? pop?.count : 0} className="wlkr-rating-glyph" data-pop={popping || undefined} aria-hidden="true">
                <Star className="wlkr-rating-base" />
                <Star className="wlkr-rating-fill" style={{ "--wlkr-rating-rest": `${100 - fill * 100}%` } as React.CSSProperties} />
              </span>
              {!readOnly && options.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  className="wlkr-rating-hit"
                  data-half={step === 0.5 ? (option === star ? "end" : "start") : undefined}
                  data-value={option}
                  aria-checked={option === current}
                  aria-label={`${option} ${option === 1 ? "star" : "stars"}`}
                  tabIndex={option === current || (checkedIndex === -1 && option === values[0]) ? 0 : -1}
                  disabled={disabled}
                  onClick={() => commit(clearable && option === current ? 0 : option)}
                  onPointerEnter={(event) => {
                    if (!disabled && event.pointerType === "mouse") setHover(option)
                  }}
                />
              ))}
            </span>
          )
        })}
      </span>
      {showValue && <span className="wlkr-rating-value" aria-hidden="true">{readout}</span>}
      {name && !readOnly && <input type="hidden" name={name} value={current} disabled={disabled} />}
    </div>
  </>
}
