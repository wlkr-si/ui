"use client"

import * as React from "react"
import * as stylex from "@stylexjs/stylex"
import type { LayoutStyles } from "./layout"
import { color, media, radius, text } from "./tokens.stylex"

export type PixelAvatarProps = Omit<React.ComponentPropsWithoutRef<"span">, "children" | "role" | "style"> & {
  /** Any string: a name, an email, an id. The same seed always draws the same face. */
  seed: string
  /** Width and height in pixels, 16–256. */
  size?: number
  /** Cells across the face. */
  grid?: 5 | 7
  shape?: "square" | "round"
  /** Optional image, shown once it has loaded. The pixels stay on error. */
  src?: string
  alt?: string
  /** Accessible name. Defaults to `alt`, then `seed`. */
  label?: string
  /** `auto` picks ink, brand or ink with one brand cell from the seed. */
  tone?: "auto" | "ink" | "brand"
  /** A 2px ring in the page colour, so overlapping avatars stand apart. `PixelAvatarGroup` turns it on. */
  ring?: boolean
  /** Where the avatar sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

export type PixelAvatarGroupProps = Omit<React.ComponentPropsWithoutRef<"div">, "role" | "style"> & {
  /** Avatars to stack, usually `PixelAvatar` elements. */
  children: React.ReactNode
  /** Avatars shown before the rest collapse into a "+N" tile, 1–99. */
  max?: number
  /** Size given to avatars that do not set their own. */
  size?: number
  /** Accessible name for the group. */
  label?: string
  /** Where the group sits in its layout: margins, width, flex and grid placement. */
  xstyle?: LayoutStyles
}

/** Effects only PixelAvatar has. Everything else comes from the tokens. */
const local = {
  round: "50%",
  /** The ring that separates avatars in a group. */
  ring: "2px",
  fade: "220ms",
  soft: "cubic-bezier(.2,.7,.2,1)",
  /** How far each avatar in a group slides apart on hover, and how long after its neighbour. */
  spread: "4px",
  spreadTime: "180ms",
  stagger: "24ms",
  /** Each avatar in a group overlaps the one before by this share of its size. */
  overlap: "-.28",
}

const on = stylex.keyframes({ from: { opacity: 1 }, to: { opacity: 0 } })

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-block",
    flex: "none",
    overflow: "hidden",
    borderRadius: radius.xs,
    backgroundColor: color.fillSecondary,
    verticalAlign: "middle",
    lineHeight: 0,
  },
  round: { borderRadius: local.round },
  ring: { outlineWidth: local.ring, outlineStyle: "solid", outlineColor: color.surfacePage },
  box: (size: string) => ({ width: size, height: size }),
  face: { display: "block", width: "100%", height: "100%" },
  ink: { fill: color.contentPrimary },
  brand: { fill: color.brand },
  /** Four covers in the page fill switch off in ordered-dither order, so the face appears cell by cell. */
  cover: {
    display: { default: null, [media.reducedMotion]: "none" },
    fill: color.fillSecondary,
    animationName: on,
    animationTimingFunction: "steps(1, end)",
    animationFillMode: "forwards",
  },
  coverFor: (duration: string) => ({ animationDuration: duration }),
  image: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: 0,
    transitionProperty: { default: "opacity", [media.reducedMotion]: "none" },
    transitionDuration: local.fade,
    // valid-styles reads a timing function only from a string or template literal.
    transitionTimingFunction: `${local.soft}`,
  },
  loaded: { opacity: 1 },

  group: {
    display: "inline-flex",
    alignItems: "center",
    maxWidth: "100%",
    paddingInlineEnd: `calc(var(--wlkr-pixel-avatar-count) * ${local.spread})`,
  },
  /** The group's size and item count travel to its items as custom properties. */
  groupVars: (size: string, count: string) => ({ "--wlkr-pixel-avatar-size": size, "--wlkr-pixel-avatar-count": count }),
  item: {
    display: "inline-flex",
    transitionProperty: { default: "transform", [media.reducedMotion]: "none" },
    transitionDuration: local.spreadTime,
    transitionTimingFunction: `${local.soft}`,
    transitionDelay: `calc(var(--wlkr-pixel-avatar-index) * ${local.stagger})`,
    /** Fine pointers spread the stack while the group is hovered or holds focus; reduced motion keeps it still. */
    transform: {
      default: null,
      [media.hover]: {
        default: null,
        [stylex.when.ancestor(":is(:hover, :focus-within)")]: {
          default: `translateX(calc(var(--wlkr-pixel-avatar-index) * ${local.spread}))`,
          [media.reducedMotion]: "none",
        },
      },
    },
  },
  itemAt: (index: string) => ({ "--wlkr-pixel-avatar-index": index }),
  overlap: { marginInlineStart: `calc(var(--wlkr-pixel-avatar-size) * ${local.overlap})` },
  more: {
    display: "inline-grid",
    placeItems: "center",
    borderRadius: radius.xs,
    backgroundColor: color.fillSecondary,
    color: color.contentSecondary,
    fontSize: text.xs,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: "\"tnum\"",
  },
})

/** Adds the app's class after StyleX's, so it wins any conflict. */
function withClass(sx: ReturnType<typeof stylex.props>, className: string | undefined) {
  return className ? { ...sx, className: `${sx.className ?? ""} ${className}` } : sx
}

/** 4×4 ordered-dither thresholds: the order cells switch on in. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const ENTRANCE_MS = 250

const clamp = (input: unknown, min: number, max: number, fallback: number) => {
  const number = Number(input)
  return input === "" || input === null || !Number.isFinite(number) ? fallback : Math.min(max, Math.max(min, number))
}
const cell = (x: number, y: number) => `M${x} ${y}h1v1h-1z`

/** FNV-1a string hash, then mulberry32: deterministic, so server and client draw the same face. */
function random(seed: string) {
  let state = 0x811c9dc5
  for (const character of seed) state = Math.imul(state ^ (character.codePointAt(0) ?? 0), 0x01000193)
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

function draw(seed: string, grid: number, tone: "auto" | "ink" | "brand") {
  const next = random(seed)
  const half = Math.ceil(grid / 2)
  const centre = half - 1
  const target = Math.round(grid * grid * (0.42 + next() * 0.16))
  const order = Array.from({ length: grid * half }, (_, index) => ({ index, weight: next() })).sort((a, b) => a.weight - b.weight)
  const on = new Set<number>()
  let count = 0
  for (const { index } of order) {
    const cost = index % half === centre ? 1 : 2
    if (count + cost > target) continue
    on.add(index)
    count += cost
  }
  const pick = tone === "auto" ? (["ink", "brand", "accent"] as const)[Math.floor(next() * 3)] : tone
  let accent: number | null = null
  if (pick === "accent") {
    const middle = Math.floor(grid / 2)
    const rows = Array.from({ length: grid }, (_, row) => row).sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle))
    accent = (rows.find(row => on.has(row * half + centre)) ?? middle) * half + centre
    on.add(accent)
  }
  let path = ""
  for (const index of on) {
    if (index === accent) continue
    const x = index % half
    const y = Math.floor(index / half)
    path += cell(x, y) + (x === centre ? "" : cell(grid - 1 - x, y))
  }
  return { path, accent: accent === null ? null : cell(centre, Math.floor(accent / half)), tone: pick === "brand" ? "brand" : "ink" }
}

function covers(grid: number) {
  const paths = ["", "", "", ""]
  for (let y = 0; y < grid; y++) for (let x = 0; x < grid; x++) paths[BAYER[(y % 4) * 4 + (x % 4)] >> 2] += cell(x, y)
  return paths
}

/** A symmetric pixel face drawn from any string, the same every time. An image covers it once loaded. */
export function PixelAvatar({ seed, size = 40, grid = 5, shape = "square", src, alt, label, tone = "auto", ring = false, className, xstyle, ...props }: PixelAvatarProps) {
  const text = typeof seed === "string" ? seed : ""
  const cells = grid === 7 ? 7 : 5
  const pixels = Math.round(clamp(size, 16, 256, 40))
  const face = React.useMemo(() => draw(text, cells, tone === "ink" || tone === "brand" ? tone : "auto"), [text, cells, tone])
  const cover = React.useMemo(() => covers(cells), [cells])
  const [loadedSrc, setLoadedSrc] = React.useState<string | null>(null)
  const loaded = Boolean(src) && loadedSrc === src
  const markCached = React.useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth > 0) setLoadedSrc(image.getAttribute("src"))
  }, [])
  const pad = shape === "round" ? 1.5 : 1
  const name = label ?? alt ?? (text || "Avatar")
  return (
    <span {...props} role="img" aria-label={name} {...withClass(stylex.props(styles.root, shape === "round" && styles.round, ring && styles.ring, styles.box(`${pixels}px`), xstyle), className)}>
      <svg {...stylex.props(styles.face)} viewBox={`${-pad} ${-pad} ${cells + pad * 2} ${cells + pad * 2}`} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
        <path {...stylex.props(face.tone === "brand" ? styles.brand : styles.ink)} d={face.path} />
        {face.accent && <path {...stylex.props(styles.brand)} d={face.accent} />}
        {cover.map((d, step) => <path key={step} {...stylex.props(styles.cover, styles.coverFor(`${((step + 1) * ENTRANCE_MS) / 4}ms`))} d={d} />)}
      </svg>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} ref={markCached} {...stylex.props(styles.image, loaded && styles.loaded)} src={src} alt="" onLoad={() => setLoadedSrc(src)} />
      )}
    </span>
  )
}

/** Overlapping avatars; the ones past `max` collapse into a "+N" tile. */
export function PixelAvatarGroup({ children, max = 4, size, label, className, xstyle, ...props }: PixelAvatarGroupProps) {
  const avatars = React.Children.toArray(children).filter((child): child is React.ReactElement<PixelAvatarProps> => React.isValidElement(child))
  const limit = Math.round(clamp(max, 1, 99, 4))
  const pixels = Math.round(clamp(size, 16, 256, 40))
  const shown = avatars.slice(0, limit)
  const extra = avatars.length - shown.length
  /** Avatars get the group's size unless they set their own. Pixel avatars also get the ring that separates them; anything
   *  with a seed counts, so wrappers and server-rendered references, whose type is not PixelAvatar itself, get it too. */
  const fit = (avatar: React.ReactElement<PixelAvatarProps>) => {
    const sized = size !== undefined && avatar.props.size === undefined
    const ringed = "seed" in avatar.props && avatar.props.ring === undefined
    return sized || ringed ? React.cloneElement(avatar, { ...(sized && { size: pixels }), ...(ringed && { ring: true }) }) : avatar
  }
  const items = [...shown.map(fit), ...(extra > 0 ? [<span key="more" role="img" aria-label={`${extra} more`} {...stylex.props(styles.more, styles.ring, styles.box(`${pixels}px`))}>+{extra}</span>] : [])]
  return (
    <div {...props} role="group" aria-label={label} {...withClass(stylex.props(stylex.defaultMarker(), styles.group, styles.groupVars(`${pixels}px`, String(Math.max(0, items.length - 1))), xstyle), className)}>
      {items.map((item, index) => <span key={item.key ?? index} {...stylex.props(styles.item, styles.itemAt(String(index)), index > 0 && styles.overlap)}>{item}</span>)}
    </div>
  )
}
