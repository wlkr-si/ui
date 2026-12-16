import { defaultFonts, fonts, getFont } from "@/lib/fonts"
import { pick, type WorkbenchValues } from "@/components/workbench/use-workbench-state"

/** Typeset's settings and the values each may take. The page address carries them under these names. */
export const measures = [
  { value: "60", label: "60ch" },
  { value: "70", label: "70ch" },
  { value: "80", label: "80ch" },
  { value: "90", label: "90ch" },
] as const
export const sizes = [
  { value: "14", label: "14px" },
  { value: "15", label: "15px" },
  { value: "16", label: "16px" },
  { value: "18", label: "18px" },
] as const
export const leadings = [
  { value: "1.6", label: "Tight", hint: "1.6" },
  { value: "1.75", label: "Regular", hint: "1.75" },
  { value: "1.9", label: "Loose", hint: "1.9" },
] as const
export const flows = [
  { value: "compact", label: "Compact", hint: "1em", css: "1em" },
  { value: "regular", label: "Regular", hint: "1.25em", css: "1.25em" },
  { value: "airy", label: "Airy", hint: "2em", css: "2em" },
] as const

const fontIds = fonts.map(font => font.id)
const monoIds = fonts.filter(font => font.category === "mono").map(font => font.id)
const textIds = fonts.filter(font => font.category !== "mono").map(font => font.id)

/** The defaults are the typography item's own look: Geist at 15px on 1.75, 70 characters wide (shadcn's typeset reads at 15px). */
export const schema = {
  measure: { default: "70", values: measures.map(option => option.value) },
  heading: { default: "inherit", values: ["inherit", ...fontIds] },
  body: { default: defaultFonts.sans, values: fontIds },
  mono: { default: defaultFonts.mono, values: monoIds },
  size: { default: "15", values: sizes.map(option => option.value) },
  leading: { default: "1.75", values: leadings.map(option => option.value) },
  flow: { default: "regular", values: flows.map(option => option.value) },
} as const

export type TypesetValues = WorkbenchValues<typeof schema>

/** The --wlkr-typeset-* variables for a set of values. Fonts left at the default are not set, so the typography
 *  item falls back to the app's own Geist and the system monospace, as it does with no settings at all. */
export function typesetVariables(values: TypesetValues): Record<string, string> {
  const vars: Record<string, string> = {}
  if (values.body !== schema.body.default) vars["--wlkr-typeset-body"] = getFont(values.body)!.family
  if (values.heading !== "inherit") vars["--wlkr-typeset-heading"] = getFont(values.heading)!.family
  if (values.mono !== schema.mono.default) vars["--wlkr-typeset-mono"] = getFont(values.mono)!.family
  vars["--wlkr-typeset-measure"] = `${values.measure}ch`
  vars["--wlkr-typeset-size"] = `${values.size}px`
  vars["--wlkr-typeset-leading"] = values.leading
  vars["--wlkr-typeset-flow"] = flows.find(flow => flow.value === values.flow)!.css
  return vars
}

/** The fonts a project has to add for these values: every chosen family that is not the app's own default. */
export function fontsToInstall(values: TypesetValues) {
  const ids = new Set<string>()
  if (values.body !== schema.body.default) ids.add(values.body)
  if (values.heading !== "inherit") ids.add(values.heading)
  if (values.mono !== schema.mono.default) ids.add(values.mono)
  return [...ids].map(id => getFont(id)!).filter(font => font.package)
}

/** A new combination that still reads well: text in a sans or a serif, code in a mono, a heading that either
 *  follows the body or contrasts with it, and looser leading for long lines and large sizes. */
export function shuffle(current: TypesetValues): TypesetValues {
  for (let attempt = 0; attempt < 8; attempt++) {
    const body = pick(textIds)
    const heading = Math.random() < .5 ? "inherit" : pick(textIds.filter(id => id !== body))
    const measure = pick(["60", "70", "80"])
    const size = pick(sizes.map(option => option.value))
    const leading = Number(size) >= 16 || measure === "80" ? pick(["1.75", "1.9"]) : pick(["1.6", "1.75"])
    const next: TypesetValues = { body, heading, measure, size, leading, mono: pick(monoIds), flow: pick(flows.map(flow => flow.value)) }
    if (next.body !== current.body || next.heading !== current.heading) return next
  }
  return current
}
