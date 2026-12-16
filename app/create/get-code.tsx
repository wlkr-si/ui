"use client"

import { CodePanel } from "@/components/code-panel"
import { SITE } from "@/lib/catalog"
import { paletteFontPackages, paletteSchema, resolvedAccent, themeCss, type PaletteValues } from "@/lib/palette"
import s from "./create.module.css"

export const themeInstall = "pnpm dlx shadcn@latest add https://ui.wlkr.si/r/theme.json"

/** The address that opens Create on these settings: only what differs from WLKR is written. */
export function shareUrl(values: PaletteValues) {
  const params = new URLSearchParams()
  for (const [key, setting] of Object.entries(paletteSchema)) {
    const value = key === "accent" ? resolvedAccent(values) : values[key as keyof PaletteValues]
    if (value !== setting.default) params.set(key, value)
  }
  const query = params.toString()
  return `${SITE}/create${query ? "?" + query : ""}`
}

function Step({ n, title, note, children }: { n: number; title: string; note?: React.ReactNode; children?: React.ReactNode }) {
  return <li className={s.step}>
    <h3 className={s.stepTitle}><span className={s.stepNumber}>{n}</span>{title}</h3>
    {note && <p className={s.stepNote}>{note}</p>}
    {children}
  </li>
}

export function GetCode({ values }: { values: PaletteValues }) {
  const fonts = paletteFontPackages(values)
  return <ol className={s.steps}>
    <Step n={1} title="Install the theme item" note="Skip this if the project already has wlkr/ui components: they bring it with them.">
      <CodePanel code={themeInstall} filename="Terminal" language="sh" />
    </Step>
    <Step n={2} title="Add the fonts" note={fonts.length ? "From fontsource, under the family names the palette uses." : "Nothing to add: text stays in your app's Geist."}>
      {fonts.length > 0 && <>
        <CodePanel code={`pnpm add ${fonts.map(font => font.package!.name).join(" ")}`} filename="Terminal" language="sh" />
        <CodePanel code={fonts.flatMap(font => font.package!.imports).map(path => `import "${path}"`).join("\n")} filename="app/layout.tsx" language="tsx" />
      </>}
    </Step>
    <Step n={3} title="Paste the palette" note="In your global stylesheet, after the variables the theme item added.">
      <CodePanel code={themeCss(values)} filename="globals.css" language="css" />
    </Step>
    <Step n={4} title="Keep the link" note="It opens this page on the same settings.">
      <CodePanel code={shareUrl(values)} filename="Link" language="text" />
    </Step>
  </ol>
}
