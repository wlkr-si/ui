"use client"

import { CodePanel } from "@/components/code-panel"
import { Tabs } from "@/registry/wlkr/tabs"
import { agentPrompt, fontSteps, importLine, installCommand, settingsCss, usage } from "./code"
import type { TypesetValues } from "./settings"
import s from "./typeset.module.css"

function Step({ n, title, children, note }: { n: number; title: string; children: React.ReactNode; note?: React.ReactNode }) {
  return <li className={s.step}>
    <h3 className={s.stepTitle}><span className={s.stepNumber}>{n}</span>{title}</h3>
    {note && <p className={s.stepNote}>{note}</p>}
    {children}
  </li>
}

export function GetCode({ values }: { values: TypesetValues }) {
  const fonts = fontSteps(values)
  const steps = <ol className={s.steps}>
    <Step n={1} title="Install the typography item">
      <CodePanel code={installCommand} filename="Terminal" language="sh" />
      <CodePanel code={importLine} filename="app/layout.tsx" language="tsx" />
    </Step>
    <Step n={2} title="Add the fonts" note={fonts ? "From fontsource, under the names the settings use." : "Nothing to add: body text uses your app's Geist and code uses the system monospace."}>
      {fonts && <>
        <CodePanel code={fonts.install} filename="Terminal" language="sh" />
        <CodePanel code={fonts.imports} filename="app/layout.tsx" language="tsx" />
      </>}
    </Step>
    <Step n={3} title="Paste the settings" note="In your global stylesheet, after the typography import.">
      <CodePanel code={settingsCss(values)} filename="globals.css" language="css" />
    </Step>
    <Step n={4} title="Wrap your content">
      <CodePanel code={usage} filename="page.tsx" language="tsx" />
    </Step>
  </ol>
  return <Tabs
    aria-label="Ways to take the settings"
    size="sm"
    className={s.codeTabs}
    items={[
      { value: "steps", label: "Steps", panel: steps },
      { value: "prompt", label: "Prompt", panel: <div className={s.prompt}><p className={s.stepNote}>For a coding agent, with your settings included.</p><CodePanel code={agentPrompt(values)} filename="Prompt" language="text" /></div> },
    ]}
  />
}
