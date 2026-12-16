/** Create's palette (decisions 8-10 of #115): the layer of the WLKR tokens a project may swap without changing a rule.
 *  Accent (any colour, shades generated, refused when it cannot meet the system's contrast), Gray, Chart colours and
 *  Radius from curated sets, and the heading and body fonts from the site's shared list. Everything else stays WLKR.
 *  Every contrast figure comes from the Contrast tool's own maths in lib/contrast.ts. */
import { contrastRatio, generateAAOptions, parseOpaqueHex, type RGB } from "@/lib/contrast"
import { fonts, getFont } from "@/lib/fonts"
import { chartSeries, radius as radiusTokens, ramps } from "@/lib/tokens"

/* ---------- Colour maths: sRGB hex and OKLCH, for generating shades ---------- */

type Oklch = { l: number; c: number; h: number }

const toLinear = (v: number) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
const fromLinear = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)

function rgbToOklch([r8, g8, b8]: RGB): Oklch {
  const [r, g, b] = [toLinear(r8), toLinear(g8), toLinear(b8)]
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: L, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 }
}

function oklchToLinear({ l: L, c, h }: Oklch) {
  const A = c * Math.cos((h * Math.PI) / 180), B = c * Math.sin((h * Math.PI) / 180)
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
}

const inGamut = (color: Oklch) => oklchToLinear(color).every(v => v >= -0.0001 && v <= 1.0001)

/** The nearest displayable colour: same lightness and hue, with chroma reduced until it fits sRGB. */
function oklchToHex(color: Oklch): string {
  let { c } = color
  if (!inGamut(color)) {
    let low = 0, high = c
    for (let i = 0; i < 24; i++) { const mid = (low + high) / 2; if (inGamut({ ...color, c: mid })) low = mid; else high = mid }
    c = low
  }
  const channels = oklchToLinear({ ...color, c }).map(v => Math.round(Math.min(255, Math.max(0, fromLinear(Math.min(1, Math.max(0, v)))))))
  return "#" + channels.map(v => v.toString(16).padStart(2, "0")).join("")
}

const rgb = (hex: string) => parseOpaqueHex(hex)!
const ratio = (a: string, b: string) => contrastRatio(rgb(a), rgb(b))
const twoPlaces = (n: number) => Math.floor(n * 100) / 100

/* ---------- Gray ---------- */

export type Ramp = [step: string, hex: string][]
const neutralRamp = ramps.find(ramp => ramp.name === "gray")!.steps as Ramp

/** The neutral ramp with a faint hue: each step keeps its lightness and gains a little chroma, fading towards white and black. */
function tinted(hue: number, strength: number): Ramp {
  return neutralRamp.map(([step, hex]) => {
    const { l } = rgbToOklch(rgb(hex))
    return [step, oklchToHex({ l, c: strength * Math.sin(Math.PI * Math.min(1, Math.max(0, l))) ** 0.6, h: hue })]
  })
}

export const grays = [
  { value: "neutral", label: "Neutral", ramp: neutralRamp },
  { value: "warm", label: "Warm", ramp: tinted(70, 0.012) },
  { value: "cool", label: "Cool", ramp: tinted(255, 0.016) },
] as const satisfies readonly { value: string; label: string; ramp: Ramp }[]

export type GrayId = (typeof grays)[number]["value"]
const grayRamp = (gray: string) => (grays.find(g => g.value === gray) ?? grays[0]).ramp
export const grayStep = (gray: string, step: string) => grayRamp(gray).find(([s]) => s === step)![1]

/* ---------- Accent ---------- */

export const defaultAccent = "33f282"
const greenRamp = ramps.find(ramp => ramp.name === "green")!.steps as Ramp
const accentSteps = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
const accentLightness = [0.97, 0.94, 0.89, 0.83, 0.76, 0.68, 0.58, 0.49, 0.41, 0.33]

/** Shades 50 to 900 of a colour, with the colour itself at the step nearest its lightness.
 *  The default accent keeps the WLKR green ramp exactly. */
export function accentRamp(hex: string): Ramp {
  if (hex.toLowerCase() === "#" + defaultAccent) return greenRamp
  const base = rgbToOklch(rgb(hex))
  const nearest = accentLightness.reduce((best, l, i) => Math.abs(l - base.l) < Math.abs(accentLightness[best] - base.l) ? i : best, 0)
  return accentSteps.map((step, i) => {
    if (i === nearest) return [step, hex.toLowerCase()]
    // Chroma tapers towards the ends, so the palest and darkest shades stay quiet.
    const taper = Math.max(0.25, 1 - Math.abs(accentLightness[i] - 0.62) * 0.9)
    return [step, oklchToHex({ l: accentLightness[i], c: base.c * taper, h: base.h })]
  })
}

export const accents = [
  { value: "33f282", label: "Green" },
  { value: "6ea8ff", label: "Blue" },
  { value: "b29cff", label: "Violet" },
  { value: "ff7ac2", label: "Pink" },
  { value: "ff8a4c", label: "Orange" },
  { value: "ffd23f", label: "Yellow" },
  { value: "3fd8c2", label: "Teal" },
] as const

/** What an accent becomes, or why it was refused. */
export type AccentCheck =
  | { ok: true; ramp: Ramp; brand: string; focus: { light: string; dark: string }; ratios: { ink: number; focusLight: number; focusDark: number } }
  | { ok: false; reason: string; suggestion: string | null }

/** Reads "#ABC", "abc123" or "#abc123" as "#abc123"; anything else is null. */
export function normalizeHex(input: string): string | null {
  let v = input.trim().replace(/^#/, "").toLowerCase()
  if (/^[0-9a-f]{3}$/.test(v)) v = v.split("").map(ch => ch + ch).join("")
  return /^[0-9a-f]{6}$/.test(v) ? "#" + v : null
}

/** brand-ink text on the brand fill: badges, pressed buttons, shortcut keys. */
const INK_ON_ACCENT = 4.5
/** The focus ring against the page in each theme (non-text contrast). */
const FOCUS_ON_PAGE = 3
/** The accent has to show on a light page at all. */
const SHOWS_ON_PAGE = 1.1

function nearestStep(ramp: Ramp, hex: string) {
  const exact = ramp.find(([, h]) => h === hex.toLowerCase())
  if (exact) return exact[0]
  const l = rgbToOklch(rgb(hex)).l
  return ramp.reduce((best, entry) => Math.abs(rgbToOklch(rgb(entry[1])).l - l) < Math.abs(rgbToOklch(rgb(best[1])).l - l) ? entry : best)[0]
}

/** The system's rules for an accent, checked with the Contrast tool's maths against the chosen gray:
 *  the ink carries 4.5:1 on it, it shows on a light page, and one of its shades keeps a 3:1 focus ring on each page. */
export function checkAccent(input: string, gray: string = "neutral"): AccentCheck {
  const hex = normalizeHex(input)
  if (!hex) return { ok: false, reason: "That is not a colour. Write six hex digits, such as 33F282.", suggestion: null }
  const ink = grayStep(gray, "1000"), lightPage = grayStep(gray, "0"), darkPage = grayStep(gray, "1000")
  const inkRatio = ratio(hex, ink)
  if (inkRatio < INK_ON_ACCENT) {
    // The Contrast tool's own AA options: the nearest lighter mix that carries the ink.
    const lighter = generateAAOptions(ink, hex.toUpperCase()).find(option => option.direction === "Toward white")
    return { ok: false, reason: `Too dark: text on it reaches ${twoPlaces(inkRatio)}:1, and the system needs 4.5:1.`, suggestion: lighter?.color ?? null }
  }
  const shows = ratio(hex, lightPage)
  if (shows < SHOWS_ON_PAGE) {
    const deeper = accentRamp(hex).find(([step, h]) => Number(step) >= 300 && ratio(h, ink) >= INK_ON_ACCENT && ratio(h, lightPage) >= SHOWS_ON_PAGE)
    return { ok: false, reason: `Too pale: it stands ${twoPlaces(shows)}:1 from a light page and would not show.`, suggestion: deeper ? deeper[1].toUpperCase() : null }
  }
  const ramp = accentRamp(hex)
  const shade = (step: string) => ramp.find(([s]) => s === step)![1]
  const brand = nearestStep(ramp, hex)
  // Focus ring: on a light page, the lightest shade from 500 down that keeps 3:1; on a dark page, the accent itself
  // or the nearest paler shade that does. WLKR's green lands on 700 and 400.
  const focusLight = ["500", "600", "700", "800", "900"].find(step => ratio(shade(step), lightPage) >= FOCUS_ON_PAGE)
  const focusDark = [...accentSteps].reverse().filter(step => Number(step) <= Number(brand)).find(step => ratio(shade(step), darkPage) >= FOCUS_ON_PAGE)
  if (!focusLight || !focusDark) return { ok: false, reason: "No shade of it keeps a 3:1 focus ring on both pages.", suggestion: null }
  return {
    ok: true, ramp, brand,
    focus: { light: focusLight, dark: focusDark },
    ratios: { ink: twoPlaces(inkRatio), focusLight: twoPlaces(ratio(shade(focusLight), lightPage)), focusDark: twoPlaces(ratio(shade(focusDark), darkPage)) },
  }
}

/* ---------- Chart colours ---------- */

type Pair = { light: string; dark: string }

/** Steps a colour's lightness until it keeps 3:1 against the page, so every series mark shows. */
function onPage(color: Oklch, page: string, direction: 1 | -1): string {
  let probe = { ...color }
  for (let i = 0; i < 60 && ratio(oklchToHex(probe), page) < FOCUS_ON_PAGE; i++) probe = { ...probe, l: probe.l + direction * 0.01 }
  return oklchToHex(probe)
}

/** A curated set from a list of hues, alternating lighter and darker so neighbouring series separate. */
function hueSet(hues: number[], chroma: number): Pair[] {
  return hues.map((h, i) => ({
    light: onPage({ l: i % 2 ? 0.62 : 0.5, c: chroma, h }, "#ffffff", -1),
    dark: onPage({ l: i % 2 ? 0.64 : 0.78, c: chroma, h }, "#010101", 1),
  }))
}

/** Eight series in shades of the accent, alternating light and dark so neighbours separate. */
function accentChart(hex: string): Pair[] {
  const { c, h } = rgbToOklch(rgb(hex))
  return [0.4, 0.6, 0.48, 0.68, 0.34, 0.54, 0.44, 0.64].map(l => ({
    light: onPage({ l, c: Math.max(c, 0.08), h }, "#ffffff", -1),
    dark: onPage({ l: l + 0.22, c: Math.max(c, 0.08), h }, "#010101", 1),
  }))
}

const wlkrChart: Pair[] = chartSeries.map(token => token.value as Pair)
const coolChart = hueSet([255, 190, 295, 225, 165, 320, 240, 205], 0.14)
const warmChart = hueSet([40, 75, 15, 95, 355, 60, 25, 85], 0.15)

export const chartSets = [
  { value: "wlkr", label: "WLKR", hint: "Colour-blind safe" },
  { value: "accent", label: "Accent", hint: "Shades" },
  { value: "cool", label: "Cool" },
  { value: "warm", label: "Warm" },
] as const
export type ChartSetId = (typeof chartSets)[number]["value"]

export function chartColours(set: string, accentHex: string): Pair[] {
  if (set === "accent") return accentChart(accentHex)
  if (set === "cool") return coolChart
  if (set === "warm") return warmChart
  return wlkrChart
}

/* ---------- Radius ---------- */

const radiusScale = ["xs", "sm", "md", "lg", "xl"] as const
type RadiusScale = Record<(typeof radiusScale)[number], string>
const wlkrRadius = Object.fromEntries(radiusScale.map(step => [step, radiusTokens.find(token => token.name === `radius-${step}`)!.value as string])) as RadiusScale

/** The whole scale moves together, so controls, overlays and panels keep their order. */
export const radii: readonly { value: string; label: string; hint: string; scale: RadiusScale; legacy: string }[] = [
  { value: "sharp", label: "Sharp", hint: "0px", scale: { xs: "0px", sm: "0px", md: "0px", lg: "0px", xl: "0px" }, legacy: "0rem" },
  { value: "default", label: "Default", hint: wlkrRadius.md, scale: wlkrRadius, legacy: ".375rem" },
  { value: "round", label: "Round", hint: "8px", scale: { xs: "4px", sm: "6px", md: "8px", lg: "12px", xl: "16px" }, legacy: ".75rem" },
]

/* ---------- Fonts ---------- */

export const textFontIds = fonts.filter(font => font.category !== "mono").map(font => font.id)
export const headingFontIds = ["inherit", ...fonts.map(font => font.id)]

/* ---------- The palette as page settings ---------- */

export type PaletteValues = { accent: string; gray: string; chart: string; radius: string; heading: string; body: string }

export const paletteSchema = {
  accent: { default: defaultAccent },
  gray: { default: "neutral", values: grays.map(g => g.value) },
  chart: { default: "wlkr", values: chartSets.map(s => s.value) },
  radius: { default: "default", values: radii.map(r => r.value) },
  heading: { default: "inherit", values: headingFontIds },
  body: { default: "geist", values: textFontIds },
} as const

/** The accent a set of values really uses: an address carrying a broken or refused colour falls back to WLKR green. */
export function resolvedAccent(values: Pick<PaletteValues, "accent" | "gray">) {
  const hex = normalizeHex(values.accent)
  return hex && checkAccent(hex, values.gray).ok ? hex.slice(1) : defaultAccent
}

type Block = Record<string, string>

/** The overrides, laid out as the theme item lays out its variables: what holds in both themes, then the themed
 *  roles for light and for dark. Only what differs from WLKR is written. */
export function paletteVariables(values: PaletteValues) {
  const root: Block = {}, light: Block = {}, dark: Block = {}
  if (values.gray !== "neutral") for (const [step, hex] of grayRamp(values.gray)) root[`--wlkr-gray-${step}`] = hex
  const accent = resolvedAccent(values)
  if (accent !== defaultAccent) {
    const check = checkAccent(accent, values.gray)
    if (check.ok) {
      for (const [step, hex] of check.ramp) root[`--wlkr-accent-${step}`] = hex
      for (const [block, focus] of [[light, check.focus.light], [dark, check.focus.dark]] as const) {
        block["--wlkr-brand"] = `var(--wlkr-accent-${check.brand})`
        block["--wlkr-focus-ring"] = `var(--wlkr-accent-${focus})`
      }
    }
  }
  if (values.chart !== "wlkr") chartColours(values.chart, "#" + accent).forEach((pair, i) => {
    light[`--wlkr-chart-${i + 1}`] = pair.light
    dark[`--wlkr-chart-${i + 1}`] = pair.dark
  })
  const radius = radii.find(r => r.value === values.radius)
  if (radius && radius.value !== "default") {
    for (const step of radiusScale) root[`--wlkr-radius-${step}`] = radius.scale[step]
    light["--radius"] = dark["--radius"] = radius.legacy
  }
  return { root, light, dark }
}

/** The body and heading font-family values, or null where WLKR's own stays. */
export function paletteFonts(values: Pick<PaletteValues, "heading" | "body">) {
  return {
    body: values.body !== paletteSchema.body.default ? getFont(values.body)?.family ?? null : null,
    heading: values.heading !== "inherit" ? getFont(values.heading)?.family ?? null : null,
  }
}

/** The fonts a project has to add: the chosen families other than its own Geist. */
export function paletteFontPackages(values: Pick<PaletteValues, "heading" | "body">) {
  const ids = new Set([values.body, values.heading].filter(id => id !== "inherit" && id !== paletteSchema.body.default))
  return [...ids].flatMap(id => getFont(id)?.package ? [getFont(id)!] : [])
}

const declarations = (block: Block) => Object.entries(block).map(([name, value]) => `  ${name}: ${value};`).join("\n")

/** The theme block Get Code gives, to paste after the theme item's variables. The canvas runs this same text. */
export function themeCss(values: PaletteValues) {
  const { root, light, dark } = paletteVariables(values)
  const { body, heading } = paletteFonts(values)
  const parts: string[] = []
  // Light roles sit in :root beside the scale; .dark re-declares every themed role it changes.
  const rootBlock = { ...root, ...light }
  if (Object.keys(rootBlock).length) parts.push(`:root {\n${declarations(rootBlock)}\n}`)
  if (Object.keys(dark).length) parts.push(`.dark {\n${declarations(dark)}\n}`)
  if (body) parts.push(`body {\n  font-family: ${body};\n}`)
  if (heading) parts.push(`h1, h2, h3, h4, h5, h6 {\n  font-family: ${heading};\n}`)
  if (!parts.length) return "/* Nothing to paste: this is WLKR's own palette. */\n"
  return ["/* wlkr/ui palette from ui.wlkr.si/create. Paste after the theme item's variables. */", ...parts].join("\n\n") + "\n"
}

/** A new look that still meets every rule: a bright accent that carries the ink, and any of the curated sets. */
export function shufflePalette(current: PaletteValues, random = Math.random): PaletteValues {
  const pickOne = <T,>(items: readonly T[]) => items[Math.floor(random() * items.length)]
  const gray = pickOne(grays.map(g => g.value))
  let accent: string = defaultAccent
  for (let attempt = 0; attempt < 60; attempt++) {
    const candidate = oklchToHex({ l: 0.72 + random() * 0.16, c: 0.11 + random() * 0.11, h: random() * 360 }).slice(1)
    if (candidate !== current.accent && checkAccent(candidate, gray).ok) { accent = candidate; break }
  }
  const body = pickOne(textFontIds)
  return {
    accent, gray,
    chart: pickOne(chartSets.map(s => s.value)),
    radius: pickOne(radii.map(r => r.value)),
    body,
    heading: random() < 0.5 ? "inherit" : pickOne(textFontIds.filter(id => id !== body)),
  }
}

/** A few colours to show in a picker, for the current theme. */
export const swatches = {
  gray: (id: string) => ["100", "500", "900"].map(step => grayStep(id, step)),
  chart: (id: string, accentHex: string, dark: boolean) => chartColours(id, accentHex).slice(0, 4).map(pair => dark ? pair.dark : pair.light),
}
