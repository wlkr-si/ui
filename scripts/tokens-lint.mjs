// Fails the build when a component marked `system: true` styles itself with anything but WLKR tokens.
// Rules and the reasoning behind them: docs/design-system.md.
import { readFile, readdir } from "node:fs/promises"
import { pathToFileURL } from "node:url"
import { breakpoints } from "../lib/tokens.ts"

const THEME = "https://ui.wlkr.si/r/theme.json"
const slugs = (await readdir("registry/meta")).filter(file => file.endsWith(".ts")).map(file => file.slice(0, -3))
const problems = []
let checked = 0

// Media queries cannot read variables, so screen widths are written out and must be the layout break tokens.
// "min-width: 901px" is the other side of "max-width: 900px", so a minimum may also be one pixel past a break.
const widths = Object.values(breakpoints)
const widthQuery = /(?:(min-width|max-width|width)\s*(?::|[<>]=?)\s*(\d*\.?\d+)(px|r?em))|(?:(\d*\.?\d+)(px|r?em)\s*[<>]=?\s*width)/g
function strayWidths(prelude) {
  return [...prelude.matchAll(widthQuery)].flatMap(match => {
    const [, feature, number = match[4], unit = match[5]] = match
    const px = Number(number) * (unit === "px" ? 1 : 16)
    return widths.includes(px) || (feature === "min-width" && widths.includes(px - 1)) ? [] : [`${number}${unit}`]
  })
}

for (const slug of slugs) {
  const { meta } = await import(pathToFileURL(`registry/meta/${slug}.ts`).href)
  if (!meta.system) continue
  checked++
  const file = `registry/wlkr/${slug}.tsx`
  const source = await readFile(file, "utf8")
  const report = (line, message) => problems.push(`${file}:${line}  ${message}`)
  if (!meta.registryDependencies?.includes(THEME)) report(1, `meta must list ${THEME} in registryDependencies, so the tokens install with it.`)
  if (!meta.examples?.length) report(1, "meta needs examples: one section per variant, size or state.")

  if (source.includes("stylex.create(")) { lintStylex(file, source, report); continue }
  const start = source.indexOf("const styles = `")
  if (start < 0) { report(1, "expected the component's CSS in `const styles = \\`...\\``."); continue }
  const end = source.indexOf("`", start + 16)
  const firstLine = source.slice(0, start).split("\n").length
  const css = source.slice(start + 16, end).replace(/\/\*[\s\S]*?\*\//g, match => match.replace(/[^\n]/g, " "))
  const own = new RegExp(`^--wlkr-${slug}-[a-z0-9-]+$`)

  css.split("\n").forEach((text, index) => {
    const line = firstLine + index
    for (const [prelude] of text.matchAll(/@media[^{]*/g)) {
      for (const width of strayWidths(prelude)) report(line, `@media: screen width ${width} is not a layout break (${widths.join("px, ")}px); use one of the --wlkr-layout-break-* values.`)
    }
    // Split declarations; a component's own knobs (--wlkr-<slug>-*) may hold literal values for effects unique to it.
    for (const declaration of text.split(/[;{}]/)) {
      const colon = declaration.indexOf(":")
      const property = colon > 0 ? declaration.slice(0, colon).trim() : ""
      const value = colon > 0 ? declaration.slice(colon + 1) : ""
      // Selector fragments like ".x:hover" also contain a colon; only real property names pass.
      if (!value.trim() || !/^(--)?[a-z-][a-z0-9-]*$/i.test(property)) continue
      const ownKnob = own.test(property)
      const say = message => report(line, `${property}: ${message}`)
      if (/#[0-9a-f]{3,8}\b/i.test(value)) say("raw hex colour; use a semantic colour token.")
      if (/\b(rgba?|hsla?|oklch|oklab)\(/i.test(value)) say("raw colour function; use a semantic colour token.")
      if (/var\(--(?!wlkr-)/.test(value)) say("non-WLKR variable; use --wlkr-* tokens (shadcn names are aliases for other code, not for components).")
      if (/var\(--wlkr-(gray|green|red|amber)-\d/.test(value)) say("primitive colour; use the semantic role instead.")
      if (/var\(--wlkr-[a-z0-9-]+\s*,/.test(value)) say("token fallback; tokens always install with the component.")
      if (ownKnob) continue
      if (/cubic-bezier\(/.test(value)) say("raw easing; use --wlkr-ease-*.")
      if (property === "stroke-width" && !/^\s*(0|inherit|none|var\(--wlkr-.+\)|calc\(.*var\(--wlkr-.+\))\s*(!important)?\s*$/.test(value)) say("raw stroke width; use --wlkr-chart-*-width or a component knob.")
      if (/(^|[\s(,])-?\d*\.?\d+m?s\b/.test(value)) say("raw duration; use --wlkr-duration-* or a component knob.")
      for (const match of value.matchAll(/(^|[\s(,])(-?\d*\.?\d+)px\b/g)) {
        if (Math.abs(Number(match[2])) > 2) say(`raw ${match[2]}px; use a space, control, radius, type, layout or chart token.`)
      }
      if (/^font-size$/.test(property) && !/var\(--wlkr-/.test(value) && !/inherit/.test(value)) say("font size must come from --wlkr-text-* or --wlkr-control-text-*.")
    }
  })
}

// StyleX components: every literal inside stylex.create and stylex.keyframes must be a token reference, a keyword or a
// small structural number. A component's own effect values live in one `const local = { ... }` object above the styles.
function lintStylex(file, source, report) {
  if (/<style[\s>]/.test(source)) report(1, "a StyleX component must not render a <style> tag; put the styles in stylex.create.")
  if (/from "@\/lib\/utils"/.test(source)) report(1, "StyleX components merge with stylex.props, not cn().")
  if (!/from "\.\/tokens\.stylex"/.test(source)) report(1, "import tokens from \"./tokens.stylex\" (relative, so StyleX can resolve them).")
  const lineAt = offset => source.slice(0, offset).split("\n").length
  for (const call of source.matchAll(/stylex\.(create|keyframes)\(/g)) {
    let depth = 0, end = call.index + call[0].length - 1
    for (; end < source.length; end++) {
      if (source[end] === "(") depth++
      else if (source[end] === ")" && --depth === 0) break
    }
    const body = source.slice(call.index, end)
    for (const literal of body.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) {
      const raw = (literal[1] ?? literal[2] ?? literal[3] ?? "").replace(/\$\{[^}]*\}/g, "")
      const line = lineAt(call.index + literal.index)
      const property = (body.slice(Math.max(0, literal.index - 60), literal.index).match(/([a-zA-Z-]+)\s*:\s*[^:]*$/) || [])[1] || "value"
      const say = message => report(line, `${property}: ${message}`)
      if (/^--wlkr-/.test(raw) || /^[:@]/.test(raw) && !/^@media/.test(raw)) continue
      if (/^@media/.test(raw)) { say("raw media query; use the media tokens."); continue }
      if (/#[0-9a-f]{3,8}\b/i.test(raw)) say("raw hex colour; use a semantic colour token.")
      if (/\b(rgba?|hsla?|oklch|oklab)\(/i.test(raw)) say("raw colour function; use a semantic colour token.")
      if (/var\(--(?!wlkr-)/.test(raw)) say("non-WLKR variable; use the tokens.")
      if (/var\(--wlkr-(gray|green|red|amber)-\d/.test(raw)) say("primitive colour; use the semantic role instead.")
      if (/cubic-bezier\(/.test(raw)) say("raw easing; use ease.*.")
      if (/(^|[\s(,])-?\d*\.?\d+m?s\b/.test(raw)) say("raw duration; use duration.* or the component's local object.")
      for (const match of raw.matchAll(/(^|[\s(,])(-?\d*\.?\d+)px\b/g)) {
        if (Math.abs(Number(match[2])) > 2) say(`raw ${match[2]}px; use a token or the component's local object.`)
      }
    }
    for (const size of body.matchAll(/fontSize:\s*([^,\n}]+)/g)) {
      if (!/^(text|control)[.[]|^"inherit"|^\{|^`[^`]*\$\{(text|control)[.[]|^"var\(--wlkr-[a-z0-9-]+\)"/.test(size[1].trim())) report(lineAt(call.index + size.index), "fontSize must come from text.* or control.text*.")
    }
  }
}

const hatches = (await readFile("registry/wlkr/slots.css", "utf8")).split("\n").filter(line => /\{/.test(line) && !line.trim().startsWith("/*"))
console.log(`Escape hatches: ${hatches.length} plain CSS rule${hatches.length === 1 ? "" : "s"} outside StyleX, in registry/wlkr/slots.css:\n${hatches.map(rule => "  " + rule.trim()).join("\n")}`)

if (problems.length) {
  console.error(`Token lint: ${problems.length} problem${problems.length === 1 ? "" : "s"} in system components.\n\n${problems.join("\n")}\n\nSee docs/design-system.md.`)
  process.exit(1)
}
console.log(`Token lint: ${checked} system component${checked === 1 ? "" : "s"} use only WLKR tokens.`)
