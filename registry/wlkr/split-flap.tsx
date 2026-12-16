"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media, weight } from "./tokens.stylex"

const DEFAULT_CHARACTERS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.:-/"

export type SplitFlapProps = Omit<React.ComponentPropsWithoutRef<"span">, "children" | "style"> & {
  /** Text to show. Uppercased; characters outside the set render as a space. */
  value: string
  /** Fixed number of cells. Pads with spaces or truncates. Defaults to the value's length. */
  length?: number
  /** Milliseconds per flap step. */
  speed?: number
  /** Milliseconds between each cell starting, left to right. */
  stagger?: number
  /** The ordered set each cell cycles through. The first character is the blank. */
  characters?: string
  size?: "sm" | "md" | "lg"
  /** Flash the last cell to settle in WLKR green. */
  accent?: boolean
  /** Announce the new value to assistive technology. */
  announce?: boolean
  /** Where the row sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

type Board = { chars: string[]; flips: number[]; accent: number }

/** Values only SplitFlap has. Everything else comes from the tokens. */
const local = {
  /** Cells shrink with the viewport so ten fit at 320px. */
  cellSm: "clamp(.9rem, 4.5vw, 1.375rem)",
  cellMd: "clamp(1.25rem, 6.5vw, 2rem)",
  cellLg: "clamp(1.5rem, 8vw, 2.75rem)",
  gapSm: "1px",
  gapMd: "2px",
  gapLg: "3px",
  cell: "var(--wlkr-split-flap-cell)",
  font: "var(--font-mono, ui-monospace, monospace)",
  /** The hinge line across the middle of each flap. */
  hinge: "1px",
  hingeOffset: "-.5px",
  /** Dark ink on the green accent, in both themes. */
  accentInk: "#000",
  /** A flap folds to a fifth of its height halfway through a step. */
  fold: "scaleY(.2)",
}

/** Two identical folds under different names, so swapping between them restarts the animation on every step. */
const flipA = stylex.keyframes({ "0%": { transform: "scaleY(1)" }, "50%": { transform: local.fold }, "100%": { transform: "scaleY(1)" } })
const flipB = stylex.keyframes({ from: { transform: "scaleY(1)" }, "50%": { transform: local.fold }, to: { transform: "scaleY(1)" } })

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    maxWidth: "100%",
    fontFamily: `${local.font}`,
    verticalAlign: "middle",
  },
  sm: { "--wlkr-split-flap-cell": local.cellSm, gap: local.gapSm },
  md: { "--wlkr-split-flap-cell": local.cellMd, gap: local.gapMd },
  lg: { "--wlkr-split-flap-cell": local.cellLg, gap: local.gapLg },
  cell: {
    position: "relative",
    display: "inline-flex",
    flex: "none",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    width: local.cell,
    height: `calc(${local.cell} * 1.3)`,
    borderRadius: 0,
    backgroundColor: color.contentPrimary,
    color: color.surfacePage,
    fontSize: `calc(${local.cell} * .72)`,
    fontWeight: weight.medium,
    lineHeight: 1,
    overflow: "hidden",
    "::after": {
      content: '""',
      position: "absolute",
      left: 0,
      right: 0,
      top: "50%",
      height: local.hinge,
      marginTop: local.hingeOffset,
      backgroundColor: color.surfacePage,
    },
  },
  accent: { backgroundColor: color.brand, color: local.accentInk },
  glyph: { display: "block", transformOrigin: "50% 50%" },
  flip: (speed: string) => ({
    animationDuration: speed,
    animationTimingFunction: "steps(2, end)",
  }),
  flipA: { animationName: { default: flipA, [media.reducedMotion]: "none" } },
  flipB: { animationName: { default: flipB, [media.reducedMotion]: "none" } },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "-1px",
    padding: 0,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

const sizeStyle = { sm: styles.sm, md: styles.md, lg: styles.lg } as const

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

function normalize(value: string, cells: number, characters: string): string[] {
  const upper = value.toUpperCase()
  const out: string[] = []
  for (let i = 0; i < cells; i++) {
    const ch = upper[i] ?? " "
    out.push(characters.includes(ch) ? ch : characters[0] ?? " ")
  }
  return out
}

/** A departure-board row. Each cell flaps forward through the alphabet until it lands. */
export function SplitFlap({
  value,
  length,
  speed = 45,
  stagger = 40,
  characters = DEFAULT_CHARACTERS,
  size = "md",
  accent = false,
  announce = false,
  className,
  xstyle,
  ...props
}: SplitFlapProps) {
  const set = characters.length > 0 ? characters : DEFAULT_CHARACTERS
  const cells = Math.max(0, Math.floor(length ?? value.length))
  const targetKey = normalize(value, cells, set).join("")
  const [board, setBoard] = React.useState<Board>(() => ({
    chars: targetKey.split(""),
    flips: targetKey.split("").map(() => 0),
    accent: -1,
  }))
  const boardRef = React.useRef<Board>(board)

  React.useEffect(() => {
    const target = targetKey.split("")
    const prev = boardRef.current
    let chars = target.map((_, i) => prev.chars[i] ?? set[0] ?? " ")
    let flips = target.map((_, i) => prev.flips[i] ?? 0)
    const commit = (next: Board) => {
      boardRef.current = next
      setBoard(next)
    }
    const timers: ReturnType<typeof setTimeout>[] = []
    let interval: ReturnType<typeof setInterval> | undefined

    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || chars.join("") === targetKey) {
      timers.push(setTimeout(() => commit({ chars: target, flips, accent: -1 }), 0))
      return () => timers.forEach(clearTimeout)
    }

    const start = performance.now()
    const step = Math.max(16, speed)
    interval = setInterval(() => {
      const elapsed = performance.now() - start
      let last = -1
      const nextChars = chars.slice()
      const nextFlips = flips.slice()
      for (let i = 0; i < target.length; i++) {
        if (nextChars[i] === target[i] || elapsed < i * Math.max(0, stagger)) continue
        const at = set.indexOf(nextChars[i])
        nextChars[i] = set[(at + 1) % set.length] ?? " "
        nextFlips[i] = (nextFlips[i] ?? 0) + 1
        if (nextChars[i] === target[i]) last = i
      }
      chars = nextChars
      flips = nextFlips
      const done = chars.every((ch, i) => ch === target[i])
      const accentAt = done && accent ? (last >= 0 ? last : boardRef.current.accent) : -1
      commit({ chars, flips, accent: accentAt })
      if (done) {
        if (interval !== undefined) clearInterval(interval)
        interval = undefined
        if (accentAt >= 0) timers.push(setTimeout(() => commit({ ...boardRef.current, accent: -1 }), 600))
      }
    }, step)

    return () => {
      if (interval !== undefined) clearInterval(interval)
      timers.forEach(clearTimeout)
    }
  }, [targetKey, set, speed, stagger, accent])

  const target = targetKey.split("")
  const step = `${Math.max(16, speed)}ms`
  return (
    <span {...props} {...withClass(stylex.props(styles.root, sizeStyle[size === "sm" || size === "lg" ? size : "md"], xstyle), className)}>
      {target.map((goal, i) => {
        const ch = board.chars[i] ?? goal
        const flips = board.flips[i] ?? 0
        return (
          <span key={i} {...stylex.props(styles.cell, board.accent === i && styles.accent)} aria-hidden="true">
            <span {...stylex.props(styles.glyph, flips > 0 && styles.flip(step), flips > 0 && (flips % 2 ? styles.flipA : styles.flipB))}>
              {ch === " " ? " " : ch}
            </span>
          </span>
        )
      })}
      <span {...stylex.props(styles.sr)} aria-live={announce ? "polite" : undefined}>{value}</span>
    </span>
  )
}
