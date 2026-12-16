"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import { Star } from "lucide-react"
import type { LayoutStyles } from "./layout"
import { color, focus, media, radius, space, text } from "./tokens.stylex"

/* Embedded GitHub outline from Lucide v0.487.0.
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/

export type GithubStarProps = {
  /** A public repository, in owner/name form. The app supplies its actual count. */
  repository: string
  count: number | null
  /** Count and star-fill duration in milliseconds. */
  duration?: number
  label?: string
  /** Added to the link after its own classes, which win any conflict. */
  className?: string
  /** Where the link sits in its layout: margins, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Values only GithubStar has. Everything else comes from the tokens. */
const local = {
  target: "32px",
  ring: "5px",
  logo: "18px",
  star: "16px",
  /** The final number reserves its width; each digit is a strip of 0–9 run three times, rolled into a 1em window. */
  line: "1em",
  column: "1ch",
  laps: "20em",
  duration: "var(--wlkr-github-star-duration)",
  digit: "var(--wlkr-github-star-digit)",
  aim: "var(--wlkr-github-star-x), var(--wlkr-github-star-y)",
  fillCurve: "cubic-bezier(.2, .65, .2, 1)",
  rollCurve: "cubic-bezier(.15, .7, .15, 1)",
  /** One burst of twelve: dots, with a four-point glint every third. */
  burst: "620ms",
  burstCurve: "cubic-bezier(.15, .6, .3, 1)",
  dot: "4px",
  dotAt: "6px",
  glint: "7px",
  glintAt: "4.5px",
  sparkle: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)",
  full: "inset(0 0 0 0)",
  empty: "inset(100% 0 0 0)",
}

/** The green star fills from the bottom up. */
const fill = stylex.keyframes({ from: { clipPath: local.empty }, to: { clipPath: local.full } })
/** Each digit rolls through two runs of 0–9 before it lands. */
const roll = stylex.keyframes({ from: { transform: "translateY(0)" }, to: { transform: `translateY(calc(${local.digit} * -1em - ${local.laps}))` } })
const burst = stylex.keyframes({
  "0%": { opacity: 0, transform: "translate(0, 0) scale(.4)" },
  "12%": { opacity: 1 },
  "100%": { opacity: 0, transform: `translate(${local.aim}) scale(.15)` },
})

const styles = stylex.create({
  link: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: space["1_5"],
    minHeight: local.target,
    color: "inherit",
    textDecoration: "none",
    fontSize: text.sm,
    lineHeight: 1,
    whiteSpace: "nowrap",
    isolation: "isolate",
    outlineWidth: { default: null, ":focus-visible": focus.width },
    outlineStyle: { default: null, ":focus-visible": "solid" },
    outlineColor: { default: null, ":focus-visible": color.focusRing },
    outlineOffset: { default: null, ":focus-visible": local.ring },
    borderRadius: { default: null, ":focus-visible": radius.xs },
  },
  logo: { width: local.logo, height: local.logo, flex: "none" },
  counter: { display: "inline-grid", fontVariantNumeric: "tabular-nums", fontFeatureSettings: '"tnum"', letterSpacing: 0 },
  /** The reserve and the digits share one cell, both against its end. */
  layer: { gridArea: "1 / 1", justifySelf: "end" },
  reserve: { visibility: "hidden" },
  digits: { display: "flex", height: local.line, overflow: "hidden" },
  digit: { display: "block", width: local.column, height: local.line, overflow: "hidden" },
  strip: { display: "block", transform: `translateY(calc(${local.digit} * -1em))` },
  rolling: {
    animationName: { default: roll, [media.reducedMotion]: "none" },
    animationDuration: local.duration,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    animationTimingFunction: local.rollCurve,
    animationFillMode: "both",
  },
  cell: { display: "block", height: local.line, lineHeight: local.line },
  symbol: { position: "relative", display: "block", width: local.star, height: local.star, flex: "none" },
  star: { position: "absolute", inset: 0, width: local.star, height: local.star },
  base: { color: color.contentSecondary },
  // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a clip path from local
  filled: { color: color.brand, fill: "currentColor", clipPath: local.full },
  filling: {
    animationName: { default: fill, [media.reducedMotion]: "none" },
    animationDuration: local.duration,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    animationTimingFunction: local.fillCurve,
    animationFillMode: "both",
  },
  burst: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" },
  particle: { position: "absolute", left: local.dotAt, top: local.dotAt, width: local.dot, height: local.dot, borderRadius: "50%", backgroundColor: color.brand, opacity: 0 },
  // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a clip path from local
  glint: { width: local.glint, height: local.glint, left: local.glintAt, top: local.glintAt, borderRadius: 0, clipPath: local.sparkle },
  /** The burst waits for the fill to finish. */
  bursting: {
    animationName: { default: burst, [media.reducedMotion]: "none" },
    animationDuration: local.burst,
    // eslint-disable-next-line @stylexjs/valid-styles -- the rule cannot read a curve from local
    animationTimingFunction: local.burstCurve,
    animationDelay: local.duration,
    animationFillMode: "both",
  },
  duration: (ms: string) => ({ "--wlkr-github-star-duration": ms }),
  digitAt: (digit: string) => ({ "--wlkr-github-star-digit": digit }),
  aimAt: (x: string, y: string) => ({ "--wlkr-github-star-x": x, "--wlkr-github-star-y": y }),
})

const format = (value: number) => String(Math.min(999999999, Math.max(0, Math.floor(value))))

/** A repository link, never a substitute for GitHub's authenticated Star action. */
export function GithubStar({ repository, count, duration = 1200, label, className, xstyle }: GithubStarProps) {
  const anchor = React.useRef<HTMLAnchorElement>(null)
  const [run, setRun] = React.useState(0)
  const enabled = React.useRef(false)
  const numeric = typeof count === "number" && Number.isFinite(count) ? Number(format(count)) : null
  const digits = numeric === null ? null : format(numeric)
  const milliseconds = Number.isFinite(duration) ? Math.max(250, Math.min(5000, duration)) : 1200
  const path = repository.split("/").slice(0, 2).map(encodeURIComponent).join("/")
  const replay = () => { if (enabled.current && numeric !== null) setRun(value => value + 1) }
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => { enabled.current = !media.matches; if (media.matches) setRun(0) }
    update(); media.addEventListener("change", update)
    const element = anchor.current
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { if (enabled.current && numeric !== null) setRun(value => value + 1); observer.disconnect() } }, { threshold: .5 })
    if (element) observer.observe(element)
    return () => { observer.disconnect(); media.removeEventListener("change", update) }
  }, [numeric])
  const running = run > 0
  const time = styles.duration(`${milliseconds}ms`)
  const sx = stylex.props(styles.link, xstyle)
  return <a ref={anchor} href={`https://github.com/${path}`} target="_blank" rel="noopener noreferrer" {...sx} className={className ? `${sx.className ?? ""} ${className}` : sx.className} aria-label={label ?? (numeric === null ? `View ${repository} on GitHub` : `View ${repository} on GitHub, ${digits} stars`)} onPointerEnter={replay} onFocus={replay}>
    {/* GitHub outline: Lucide v0.487.0, ISC. Embedded for compatibility with brand-free Lucide releases. */}<svg {...stylex.props(styles.logo)} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
    {digits === null ? <span>GitHub</span> : <React.Fragment key={`${numeric}-${run}`}>
      <span {...stylex.props(styles.counter, time)} aria-hidden="true">
        <span {...stylex.props(styles.layer, styles.reserve)}>{digits}</span>
        <span {...stylex.props(styles.layer, styles.digits)}>{[...digits].map((digit, index) => <span {...stylex.props(styles.digit)} key={index}>
          <span {...stylex.props(styles.strip, styles.digitAt(digit), running && styles.rolling)}>{Array.from({ length: 30 }, (_, i) => <span {...stylex.props(styles.cell)} key={i}>{i % 10}</span>)}</span>
        </span>)}</span>
      </span>
      <span aria-hidden="true" {...stylex.props(styles.symbol, time)}>
        <Star {...stylex.props(styles.star, styles.base)} />
        <Star {...stylex.props(styles.star, styles.filled, running && styles.filling)} />
        <span {...stylex.props(styles.burst)}>{Array.from({ length: 12 }, (_, i) => {
          const angle = i * Math.PI / 6
          const distance = i % 3 === 0 ? 32 : 25
          return <i {...stylex.props(styles.particle, i % 3 === 0 && styles.glint, styles.aimAt(`${(Math.cos(angle) * distance).toFixed(2)}px`, `${(Math.sin(angle) * distance).toFixed(2)}px`), running && styles.bursting)} key={i} />
        })}</span>
      </span>
    </React.Fragment>}
  </a>
}
