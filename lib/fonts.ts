/** The site's shared font list (decision 7 of #115), used by Typeset and Create.
 *  Every family is open-licence and hosted in public/fonts beside its licence. The browser fetches a file only
 *  when text on the page uses its family, so a family loads only once someone chooses it. */

export type FontCategory = "sans" | "serif" | "mono"

export type FontFile = { file: string; weight: string; style: "normal" | "italic" }

export type Font = {
  id: string
  name: string
  category: FontCategory
  /** The CSS font-family value: the family name the npm package registers, then a generic fallback. */
  family: string
  /** Where a project gets it. Null for the system stack. */
  package: { name: string; imports: string[] } | null
  /** Latin woff2 files in public/fonts. Empty for the system stack. */
  files: FontFile[]
  licence: string | null
}

const variable = (slug: string, family: string, fallback: string, weight: string): Pick<Font, "family" | "package" | "files" | "licence"> => ({
  family: `"${family}", ${fallback}`,
  package: { name: `@fontsource-variable/${slug}`, imports: [`@fontsource-variable/${slug}`] },
  files: [
    { file: `${slug}-latin-wght-normal.woff2`, weight, style: "normal" },
    { file: `${slug}-latin-wght-italic.woff2`, weight, style: "italic" },
  ],
  licence: `/fonts/${slug}-LICENSE.txt`,
})

export const fonts: readonly Font[] = [
  { id: "geist", name: "Geist", category: "sans", family: '"Geist Variable", sans-serif', package: { name: "@fontsource-variable/geist", imports: ["@fontsource-variable/geist"] }, files: [{ file: "geist-latin-wght-normal.woff2", weight: "100 900", style: "normal" }], licence: "/fonts/OFL.txt" },
  { id: "inter", name: "Inter", category: "sans", ...variable("inter", "Inter Variable", "sans-serif", "100 900") },
  { id: "ibm-plex-sans", name: "IBM Plex Sans", category: "sans", ...variable("ibm-plex-sans", "IBM Plex Sans Variable", "sans-serif", "100 700") },
  { id: "source-serif-4", name: "Source Serif 4", category: "serif", ...variable("source-serif-4", "Source Serif 4 Variable", "serif", "200 900") },
  { id: "newsreader", name: "Newsreader", category: "serif", ...variable("newsreader", "Newsreader Variable", "serif", "200 800") },
  { id: "system-mono", name: "System mono", category: "mono", family: "ui-monospace, SFMono-Regular, Menlo, monospace", package: null, files: [], licence: null },
  { id: "geist-mono", name: "Geist Mono", category: "mono", ...variable("geist-mono", "Geist Mono Variable", "monospace", "100 900") },
  { id: "jetbrains-mono", name: "JetBrains Mono", category: "mono", ...variable("jetbrains-mono", "JetBrains Mono Variable", "monospace", "100 800") },
  {
    id: "ibm-plex-mono", name: "IBM Plex Mono", category: "mono", family: '"IBM Plex Mono", monospace',
    package: { name: "@fontsource/ibm-plex-mono", imports: ["@fontsource/ibm-plex-mono/400.css", "@fontsource/ibm-plex-mono/600.css"] },
    files: ["400", "600"].flatMap(weight => (["normal", "italic"] as const).map(style => ({ file: `ibm-plex-mono-latin-${weight}-${style}.woff2`, weight, style }))),
    licence: "/fonts/ibm-plex-mono-LICENSE.txt",
  },
]

/** The site's defaults: Geist for text, the system stack for code. */
export const defaultFonts = { sans: "geist", mono: "system-mono" } as const

export const fontCategories: { id: FontCategory; name: string }[] = [
  { id: "sans", name: "Sans" },
  { id: "serif", name: "Serif" },
  { id: "mono", name: "Mono" },
]

export function getFont(id: string): Font | undefined {
  return fonts.find(font => font.id === id)
}

/** Fonts grouped by category, the shape a grouped picker takes. */
export function fontGroups(categories: readonly FontCategory[] = ["sans", "serif", "mono"]) {
  return fontCategories.filter(category => categories.includes(category.id)).map(category => ({
    label: category.name,
    options: fonts.filter(font => font.category === category.id).map(font => ({ value: font.id, label: font.name })),
  }))
}

// Latin, as fontsource defines it, so these faces never claim characters they do not have.
const latin = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"

/** @font-face rules for every hosted family, under the same names the npm packages use, so code copied from the
 *  site renders the same in a project. Declaring a face fetches nothing until text uses it. */
export const fontFaceCss = fonts.flatMap(font => font.files.map(({ file, weight, style }) => {
  const name = font.family.split(",")[0]
  return `@font-face{font-family:${name};font-style:${style};font-display:swap;font-weight:${weight};src:url(/fonts/${file}) format("woff2");unicode-range:${latin}}`
})).join("\n")
