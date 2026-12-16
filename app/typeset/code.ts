import { getFont } from "@/lib/fonts"
import { flows, leadings, typesetVariables, fontsToInstall, schema, type TypesetValues } from "./settings"

export const installCommand = "pnpm dlx shadcn@latest add https://ui.wlkr.si/r/typography.json"
export const importLine = `// The CLI prints the stylesheet's path; import it once, for example in your root layout.
import "@/styles/wlkr-typography.css"`
export const usage = `<article className="wlkr-typography wlkr-reading wlkr-prose">
  {/* Headings, paragraphs, lists, code, quotes and tables */}
</article>`

/** The settings block to paste after the typography item: the same variables the canvas sets. */
export function settingsCss(values: TypesetValues) {
  const lines = Object.entries(typesetVariables(values)).map(([name, value]) => `  ${name}: ${value};`)
  return `/* Typeset settings for the wlkr/ui typography item. */\n.wlkr-typography {\n${lines.join("\n")}\n}`
}

export function fontSteps(values: TypesetValues) {
  const chosen = fontsToInstall(values)
  if (!chosen.length) return null
  return {
    install: `pnpm add ${chosen.map(font => font.package!.name).join(" ")}`,
    imports: chosen.flatMap(font => font.package!.imports).map(path => `import "${path}"`).join("\n"),
  }
}

const describeFont = (id: string) => getFont(id)?.name ?? id

/** One prompt with the values baked in, for handing the job to a coding agent. */
export function agentPrompt(values: TypesetValues) {
  const fontsNote = fontSteps(values)
  const leading = leadings.find(option => option.value === values.leading)!
  const flow = flows.find(option => option.value === values.flow)!
  return [
    "Set the long-form text in this project with the wlkr/ui typography item.",
    "",
    `1. Run \`${installCommand}\` and import the stylesheet it adds once, globally.`,
    fontsNote
      ? `2. Run \`${fontsNote.install}\` and import the font packages once, globally: ${fontsToInstall(values).flatMap(font => font.package!.imports).join(", ")}.`
      : "2. No fonts to add: body text uses the app's Geist and code uses the system monospace.",
    "3. Add this block to the global stylesheet, after the typography import:",
    "",
    settingsCss(values),
    "",
    '4. Wrap long-form content (articles, docs, changelogs) in an element with className="wlkr-typography wlkr-reading wlkr-prose". Do not restyle its headings, lists, code or tables; the item does that.',
    "",
    `The settings: body ${values.body === schema.body.default ? "Geist (the app's own)" : describeFont(values.body)}, headings ${values.heading === "inherit" ? "the same as the body" : describeFont(values.heading)}, code ${describeFont(values.mono)}, ${values.size}px text on ${leading.label.toLowerCase()} leading (${leading.value}), lines at most ${values.measure} characters, ${flow.label.toLowerCase()} spacing between blocks (${flow.css}).`,
  ].join("\n")
}
