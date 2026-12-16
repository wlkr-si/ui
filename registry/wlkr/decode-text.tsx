"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media } from "./tokens.stylex"

export type DecodeTextProps = Omit<React.HTMLAttributes<HTMLElement>, "children" | "style"> & {
  /** The final text. Present in server HTML and read once by assistive tech. */
  text: string
  /** "view" plays once on scroll into view, "hover" replays on pointer or focus, "both" does each. */
  trigger?: "view" | "hover" | "both"
  /** Sweep length in milliseconds, clamped to 200–4000. */
  duration?: number
  /** Characters the noise is drawn from, e.g. "01", "▚▞░▒▓" or "ABCDEFGHIJKLMNOPQRSTUVWXYZ". */
  glyphs?: string
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3"
  /** Where the text sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only DecodeText has. Everything else comes from the tokens. */
const local = {
  /** A landed character flashes success, then eases back to the text colour. */
  settle: "160ms",
  soft: "cubic-bezier(.2,.7,.2,1)",
}

const styles = stylex.create({
  word: { display: "inline-block", whiteSpace: "nowrap" },
  cell: { position: "relative", display: "inline-block" },
  real: {
    transitionProperty: "color",
    transitionDuration: local.settle,
    transitionTimingFunction: `${local.soft}`,
  },
  /** Reduced motion always shows the real character in the text colour. */
  noise: { visibility: { default: "hidden", [media.reducedMotion]: "visible" } },
  landed: {
    color: { default: color.success, [media.reducedMotion]: "inherit" },
    transitionProperty: "none",
    transitionDuration: "0s",
    transitionTimingFunction: "ease",
  },
  glyph: {
    position: "absolute",
    inset: 0,
    display: { default: "flex", [media.reducedMotion]: "none" },
    alignItems: "center",
    justifyContent: "center",
    color: color.contentSecondary,
    fontVariantNumeric: "tabular-nums",
    pointerEvents: "none",
  },
  sr: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
    borderStyle: "none",
    borderColor: "currentColor",
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

const FRAME_MS = 50
const FLASH_MS = 120
const FLICKER_MS = 180

type Frame = { elapsed: number; tick: number } | null

function pick(set: string[], index: number, tick: number) {
  const mixed = Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(tick + 7, 0x85ebca6b)
  return set[((mixed ^ (mixed >>> 15)) >>> 0) % set.length]
}

/** Inline text that resolves out of glyph noise, left to right, into its final words. Width never changes. */
export function DecodeText({ text, trigger = "both", duration = 700, glyphs = "01", as: Tag = "span", className, xstyle, ...props }: DecodeTextProps) {
  const root = React.useRef<HTMLElement | null>(null)
  const lastText = React.useRef(text)
  const [frame, setFrame] = React.useState<Frame>(null)
  const timing = Number.isFinite(duration) ? Math.max(200, Math.min(4000, duration)) : 700
  const content = typeof text === "string" ? text : ""
  const glyphSet = React.useMemo(() => { const set = Array.from(glyphs ?? "").filter(glyph => !/\s/.test(glyph)); return set.length ? set : ["0", "1"] }, [glyphs])
  const words = React.useMemo(() => {
    let position = 0
    return content.split(/(\s+)/).filter(Boolean).map(chunk => /\s/.test(chunk) ? chunk : Array.from(chunk).map(character => ({ character, index: position++ })))
  }, [content])
  const count = words.reduce((total, word) => total + (typeof word === "string" ? 0 : word.length), 0)

  React.useEffect(() => {
    const element = root.current
    if (!element || count === 0) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0
    let started = 0
    let drawn = 0
    function finish() { if (request) cancelAnimationFrame(request); request = 0; setFrame(null) }
    function step(time: number) {
      if (!started) { started = time; drawn = time - FRAME_MS }
      const elapsed = time - started
      if (elapsed >= timing + FLASH_MS) { finish(); return }
      if (time - drawn >= FRAME_MS) { drawn = time; setFrame({ elapsed, tick: Math.floor(elapsed / FRAME_MS) }) }
      request = requestAnimationFrame(step)
    }
    function play() {
      if (preference.matches || document.hidden) return
      if (request) cancelAnimationFrame(request)
      started = 0
      request = requestAnimationFrame(step)
    }
    function hover(event: Event) { if (event instanceof PointerEvent && event.pointerType === "touch") return; play() }
    function settle() { if (preference.matches || document.hidden) finish() }
    const hosts = trigger === "view" ? [] : [element, element.parentElement?.closest("a,button")].filter((host, index, list): host is HTMLElement => host instanceof HTMLElement && list.indexOf(host) === index)
    hosts.forEach(host => { host.addEventListener("pointerenter", hover); host.addEventListener("focus", play) })
    const observer = trigger === "hover" ? null : new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { observer?.disconnect(); play() } }, { threshold: .4 })
    observer?.observe(element)
    if (lastText.current !== text) { lastText.current = text; play() }
    preference.addEventListener("change", settle)
    document.addEventListener("visibilitychange", settle)
    return () => {
      finish()
      observer?.disconnect()
      hosts.forEach(host => { host.removeEventListener("pointerenter", hover); host.removeEventListener("focus", play) })
      preference.removeEventListener("change", settle)
      document.removeEventListener("visibilitychange", settle)
    }
  }, [text, trigger, timing, count])

  const landing = (index: number) => timing * (1 - Math.sqrt(1 - (index + 1) / count))
  const setRoot = React.useCallback((node: HTMLElement | null) => { root.current = node }, [])
  return <Tag ref={setRoot} {...props} {...withClass(stylex.props(xstyle), className)}>
    <span {...stylex.props(styles.sr)}>{content}</span>
    <span aria-hidden="true">{words.map((word, wordIndex) => typeof word === "string" ? word : <span {...stylex.props(styles.word)} key={wordIndex}>{word.map(({ character, index }) => {
      const until = frame ? landing(index) - frame.elapsed : -Infinity
      const state = until > 0 ? "noise" : frame && until > -FLASH_MS ? "landed" : "final"
      const tick = frame?.tick ?? 0
      const glyph = state === "noise" ? pick(glyphSet, index, until < FLICKER_MS ? tick : Math.floor(tick / 4)) : null
      return <span {...stylex.props(styles.cell)} key={index}><span {...stylex.props(styles.real, state === "noise" && styles.noise, state === "landed" && styles.landed)}>{character}</span>{glyph && <span {...stylex.props(styles.glyph)}>{glyph}</span>}</span>
    })}</span>)}</span>
  </Tag>
}
