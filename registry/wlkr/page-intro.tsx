"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { media } from "./tokens.stylex"

export type PageIntroProps = {
  title: string
  description?: React.ReactNode
  as?: "h1" | "h2"
  className?: string
  titleClassName?: string
  reveal?: boolean
  duration?: number
  /** Where the intro sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only PageIntro has. It keeps its own fallbacks, so it renders without the WLKR theme: the title font is
 *  var(--font-sans, ...) and the copy colour var(--muted-foreground, #696969), written in place in the styles. */
const local = {
  gap: "28px",
  /** The title scale. An app sets --wlkr-page-intro-size on the heading or any ancestor to use its own. */
  titleSize: "var(--wlkr-page-intro-size, clamp(64px, 8.3vw, 124px))",
  /** Under 620px the title is a fixed size and the copy a little smaller. */
  titleSizeNarrow: "var(--wlkr-page-intro-size, 68px)",
  titleTracking: "-.078em",
  copyWidth: "34rem",
  copySize: "16px",
  copySizeNarrow: "15px",
  /** The binary glyphs are a little smaller than the letters they stand in for. */
  bitSize: ".64em",
}

const styles = stylex.create({
  root: { display: "flex", flexDirection: "column", gap: local.gap },
  title: {
    margin: 0,
    fontFamily: "var(--font-sans, var(--font-geist-sans, Geist, Arial, Helvetica, sans-serif))",
    fontSize: { default: local.titleSize, "@media (max-width: 620px)": local.titleSizeNarrow },
    lineHeight: 0.96,
    fontWeight: 620,
    letterSpacing: local.titleTracking,
    whiteSpace: "pre-wrap",
  },
  copy: {
    maxWidth: local.copyWidth,
    margin: 0,
    fontSize: { default: local.copySize, "@media (max-width: 620px)": local.copySizeNarrow },
    lineHeight: 1.6,
    color: "var(--muted-foreground, #696969)",
  },
  word: { position: "relative", display: "inline-block", whiteSpace: "nowrap" },
  /** Reduced motion always shows the real letters, even mid-reveal. */
  real: { display: "inline-block", visibility: { default: null, [media.reducedMotion]: "visible" } },
  realClip: (clip: string) => ({ clipPath: { default: clip, [media.reducedMotion]: "none" } }),
  bits: {
    position: "absolute",
    inset: 0,
    display: { default: "flex", [media.reducedMotion]: "none" },
    alignItems: "center",
    justifyContent: "space-around",
    fontFamily: "monospace",
    fontSize: local.bitSize,
    letterSpacing: 0,
    lineHeight: 1,
    pointerEvents: "none",
  },
  bitsClip: (clip: string) => ({ clipPath: clip }),
  srOnly: {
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

/** Adds the app's class after StyleX's, so StyleX wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** Final text is present in SSR and accessibility APIs; binary glyphs occupy the final glyph's exact width. */
export function PageIntro({ title, description, as = "h1", className, titleClassName, reveal = true, duration = 1100, xstyle }: PageIntroProps) {
  const root = React.useRef<HTMLElement>(null)
  const [frame, setFrame] = React.useState({ active: false, progress: 1, tick: 0 })
  const timing = Math.max(400, Math.min(3000, Number.isFinite(duration) ? duration : 1100))
  React.useEffect(() => {
    function reset() { setFrame({ active: false, progress: 1, tick: 0 }) }
    if (!reveal) { reset(); return }
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0, started = 0, drawn = 0, played = false
    function finish() { if (request) cancelAnimationFrame(request); request = 0; setFrame({ active: false, progress: 1, tick: 0 }) }
    function tick(time: number) { if (!started) started = time; const elapsed = time - started; if (elapsed >= timing) { finish(); return } if (time - drawn >= 50) { setFrame({ active: true, progress: elapsed / timing, tick: Math.floor(elapsed / 250) }); drawn = time } request = requestAnimationFrame(tick) }
    const observer = new IntersectionObserver(entries => { if (entries[0]?.isIntersecting && !played && !preference.matches) { played = true; request = requestAnimationFrame(tick); observer.disconnect() } }, { threshold: .15 })
    if (root.current) observer.observe(root.current)
    function stopForPreference() { if (preference.matches || document.hidden) finish() }
    preference.addEventListener("change", stopForPreference)
    document.addEventListener("visibilitychange", stopForPreference)
    return () => { if (request) cancelAnimationFrame(request); observer.disconnect(); preference.removeEventListener("change", stopForPreference); document.removeEventListener("visibilitychange", stopForPreference) }
  }, [title, reveal, timing])
  const Heading = as
  const words = React.useMemo(() => { const chunks = title.split(/(\s+)/); return chunks.map((word, index) => ({ word, position: [...chunks.slice(0, index).join("")].filter(character => ! /\s/.test(character)).length })) }, [title])
  const length = [...title].filter(character => ! /\s/.test(character)).length
  const decoded = frame.progress * length
  return (
    <header ref={root} {...withClass(stylex.props(styles.root, xstyle), className)}>
      <Heading {...withClass(stylex.props(styles.title), titleClassName)}>
        <span {...stylex.props(styles.srOnly)}>{title}</span>
        <span aria-hidden="true">{words.map(({ word, position }, wordIndex) => {
          if (/\s/.test(word)) return word
          const progress = frame.active ? Math.max(0, Math.min(1, (decoded - position) / [...word].length)) : 1
          return (
            <span {...stylex.props(styles.word)} key={wordIndex}>
              <span {...stylex.props(styles.real, progress < 1 && styles.realClip(`inset(0 ${(1 - progress) * 100}% 0 0)`))}>{word}</span>
              {progress < 1 && <span {...stylex.props(styles.bits, styles.bitsClip(`inset(0 0 0 ${progress * 100}%)`))}>{[...word].map((_, characterIndex) => <span key={characterIndex}>{(position + characterIndex + frame.tick) % 2}</span>)}</span>}
            </span>
          )
        })}</span>
      </Heading>
      {description && <div {...stylex.props(styles.copy)}>{description}</div>}
    </header>
  )
}
