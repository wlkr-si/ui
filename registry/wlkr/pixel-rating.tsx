"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type PixelRatingProps = Omit<React.ComponentPropsWithoutRef<"div">, "children" | "defaultValue" | "onChange" | "style"> & {
  /** Controlled value, 0 (none) to `max`. */
  value?: number
  /** Starting value when uncontrolled. */
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** Number of blocks. */
  max?: number
  readOnly?: boolean
  disabled?: boolean
  /** Block size: 12px, 16px or 22px. */
  size?: "sm" | "md" | "lg"
  /** Where the rating sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only Pixel rating has. Its colours follow the app's shadcn names (ink is var(--foreground), rules var(--border),
 *  the block var(--background) and the newest var(--brand)), with plain fallbacks so it works without a theme. */
const local = {
  gapSm: "3px",
  gapMd: "4px",
  gapLg: "5px",
  blockSm: "12px",
  blockMd: "16px",
  blockLg: "22px",
  line: "1px",
  ring: "2px",
  faded: 0.45,
  dim: 0.3,
  /** Filled blocks pop in three hard steps, one after another. */
  pop: "150ms",
  stagger: 45,
}

const pop = stylex.keyframes({
  "0%": { transform: "scale(0)" },
  "50%": { transform: "scale(.5)" },
  "100%": { transform: "none" },
})

const styles = stylex.create({
  root: { display: "inline-flex", flexWrap: "wrap", gap: local.gapMd, maxWidth: "100%", verticalAlign: "middle", touchAction: "manipulation" },
  rootSm: { gap: local.gapSm },
  rootLg: { gap: local.gapLg },
  rootDisabled: { opacity: local.faded },
  block: {
    position: "relative",
    boxSizing: "border-box",
    flex: "none",
    width: local.blockMd,
    height: local.blockMd,
    borderWidth: local.line,
    borderStyle: "solid",
    borderColor: "var(--border, currentColor)",
    borderRadius: 0,
    backgroundColor: "var(--background, #fff)",
    cursor: "pointer",
    outlineWidth: { default: null, ":focus-visible": local.ring },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": "var(--brand, #33f282)" },
    outlineOffset: { default: null, ":focus-visible": local.ring },
  },
  blockSm: { width: local.blockSm, height: local.blockSm },
  blockLg: { width: local.blockLg, height: local.blockLg },
  still: { cursor: "default" },
  blocked: { cursor: "not-allowed" },
  fill: { position: "absolute", inset: local.line, borderRadius: 0, backgroundColor: "var(--foreground, currentColor)" },
  newest: { backgroundColor: "var(--brand, #33f282)" },
  dim: { opacity: local.dim },
  /** Hover previews blocks past the value with a 2px checker. */
  preview: {
    backgroundColor: "transparent",
    backgroundImage: "repeating-conic-gradient(var(--foreground, currentColor) 0 25%, transparent 0 50%)",
    backgroundPosition: "0 0",
    backgroundSize: "4px 4px",
  },
  previewNewest: { backgroundImage: "repeating-conic-gradient(var(--brand, #33f282) 0 25%, transparent 0 50%)" },
  pop: {
    animationName: { default: pop, [media.reducedMotion]: "none" },
    animationDuration: local.pop,
    animationTimingFunction: "steps(3, end)",
    animationFillMode: "both",
  },
  popDelay: (delay: string) => ({ animationDelay: delay }),
})

const rootSize = { sm: styles.rootSm, md: null, lg: styles.rootLg } as const
const blockSize = { sm: styles.blockSm, md: null, lg: styles.blockLg } as const

const clamp = (n: number, max: number) => Math.min(max, Math.max(0, Math.round(n)))

/** A row of square blocks. Click to rate; click the current value to clear. */
export function PixelRating({
  value: valueProp,
  defaultValue = 0,
  onValueChange,
  max: maxProp = 5,
  readOnly = false,
  disabled = false,
  size = "md",
  className,
  xstyle,
  onPointerLeave,
  ...props
}: PixelRatingProps) {
  const max = Math.max(1, Math.floor(maxProp))
  const [inner, setInner] = React.useState(() => clamp(defaultValue, max))
  const [hover, setHover] = React.useState<number | null>(null)
  const [popFrom, setPopFrom] = React.useState(max)
  const [stamp, setStamp] = React.useState(0)
  const blocks = React.useRef<(HTMLSpanElement | null)[]>([])
  const id = React.useId()
  const controlled = valueProp !== undefined
  const value = clamp(controlled ? valueProp : inner, max)
  const interactive = !readOnly && !disabled

  const commit = (next: number, focus: boolean) => {
    const v = clamp(next, max)
    if (focus) blocks.current[Math.max(0, v - 1)]?.focus()
    if (v === value) return
    setPopFrom(value)
    setStamp(s => s + 1)
    if (!controlled) setInner(v)
    onValueChange?.(v)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLSpanElement>, index: number) => {
    if (!interactive) return
    const key = event.key
    let next: number | null = null
    if (key === "ArrowRight" || key === "ArrowUp") next = Math.max(1, value + 1)
    else if (key === "ArrowLeft" || key === "ArrowDown") next = Math.max(1, value - 1)
    else if (key === "Home") next = 1
    else if (key === "End") next = max
    else if (key === "0" || key === "Backspace" || key === "Delete") next = 0
    else if (/^[1-9]$/.test(key) && Number(key) <= max) next = Number(key)
    else if (key === " " || key === "Enter") next = index + 1 === value ? 0 : index + 1
    if (next === null) return
    event.preventDefault()
    commit(next, true)
  }

  const focusIndex = value > 0 ? value - 1 : 0
  const shown = interactive && hover !== null ? hover : value
  const step = size === "sm" || size === "lg" ? size : "md"
  const sx = stylex.props(styles.root, rootSize[step], disabled && styles.rootDisabled, xstyle)

  return (
    <div
      {...props}
      role="radiogroup"
      aria-readonly={readOnly || undefined}
      aria-disabled={disabled || undefined}
      {...sx}
      className={className ? `${sx.className ?? ""} ${className}` : sx.className}
      data-size={step}
      data-disabled={disabled ? "" : undefined}
      onPointerLeave={event => {
        setHover(null)
        onPointerLeave?.(event)
      }}
    >
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1
        let state: "on" | "preview" | "dim" | "off" = "off"
        if (interactive && hover !== null) state = n <= hover ? (n <= value ? "on" : "preview") : n <= value ? "dim" : "off"
        else if (n <= value) state = "on"
        const newest = state !== "off" && state !== "dim" && n === shown
        const pop = state === "on" && n > popFrom && stamp > 0
        return (
          <span
            key={n}
            id={`${id}-${n}`}
            ref={el => {
              blocks.current[i] = el
            }}
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} of ${max}`}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? -1 : i === focusIndex ? 0 : -1}
            {...stylex.props(styles.block, blockSize[step], disabled ? styles.blocked : !interactive && styles.still)}
            onKeyDown={event => onKeyDown(event, i)}
            onPointerEnter={event => {
              if (interactive && event.pointerType === "mouse") setHover(n)
            }}
            onClick={() => {
              if (interactive) commit(n === value ? 0 : n, false)
            }}
          >
            {state !== "off" && (
              <span
                key={pop ? `pop-${stamp}` : "still"}
                {...stylex.props(
                  styles.fill,
                  state === "preview" ? [styles.preview, newest && styles.previewNewest] : newest && styles.newest,
                  state === "dim" && styles.dim,
                  pop && [styles.pop, styles.popDelay(`${(n - popFrom - 1) * local.stagger}ms`)],
                )}
                aria-hidden="true"
              />
            )}
          </span>
        )
      })}
    </div>
  )
}
