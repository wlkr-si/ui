"use client"

import * as React from "react"
import { Check, Code2, Copy } from "lucide-react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@/registry/wlkr/button"
import { Sheet } from "@/registry/wlkr/sheet"
import { Tooltip } from "@/registry/wlkr/tooltip"
import { space } from "../../registry/wlkr/tokens.stylex"
import s from "./charts.module.css"

/** View Code opens 700 wide from the right. */
const sheetStyles = stylex.create({ wide: { width: `min(700px, 100vw - ${space[12]})` } })

const WIDE = "(min-width: 768px)"
function subscribeWide(onChange: () => void) {
  const query = matchMedia(WIDE)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

/** Copies text and says so for two seconds. */
function useCopy(text: string) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(text); setCopied(true) } catch { setCopied(false); return }
    timer.current = setTimeout(() => setCopied(false), 2000)
  }
  return { copied, copy }
}

/** One example on /charts: its name, copy and View Code over the live chart, a sentence on when to use it underneath.
 *  View Code opens the source in a sheet from the right, or from the bottom on a phone. */
export function ExampleCard({ id, name, title, description, file, code, markup, children }: {
  id: string
  /** The part's name, for labels: "Bar Chart". */
  name: string
  title: string
  description: React.ReactNode
  /** The file name shown over the code. */
  file: string
  code: string
  /** Build-time highlighter markup for `code`. */
  markup: string
  children: React.ReactNode
}) {
  const card = useCopy(code)
  const sheet = useCopy(code)
  const wide = React.useSyncExternalStore(subscribeWide, () => matchMedia(WIDE).matches, () => true)
  const label = `${name}: ${title}`

  return <figure id={id} className={s.card} aria-label={label}>
    <div className={s.cardBar}>
      <figcaption className={s.cardTitle} title={title}>{title}</figcaption>
      <div className={s.cardTools}>
        <Tooltip label={card.copied ? "Copied" : "Copy code"}>
          <Button size="icon-xs" variant="ghost" aria-label={`Copy the code for ${label}`} onClick={card.copy} data-copied={card.copied || undefined}>
            {card.copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </Button>
        </Tooltip>
        <Sheet
          side={wide ? "right" : "bottom"}
          title={label}
          xstyle={wide ? sheetStyles.wide : undefined}
          trigger={<Button size="xs" variant="secondary" aria-label={`View Code for ${label}`}><Code2 aria-hidden="true" />View Code</Button>}
        >
          <div className={s.source}>
            <div className={s.caption}>
              <span>{file}</span>
              <Tooltip label={sheet.copied ? "Copied" : "Copy code"}>
                <Button size="icon-sm" variant="ghost" aria-label={`Copy ${file}`} onClick={sheet.copy}>
                  {sheet.copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                </Button>
              </Tooltip>
            </div>
            <div className={s.markup} tabIndex={0} role="region" aria-label={`${file} source`} dangerouslySetInnerHTML={{ __html: markup }} />
          </div>
        </Sheet>
        <span role="status" className={s.status}>{card.copied || sheet.copied ? "Code copied." : ""}</span>
      </div>
    </div>
    <div className={s.cardBody}>{children}</div>
    <p className={s.cardNote}>{description}</p>
  </figure>
}
