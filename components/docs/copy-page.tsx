"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/registry/wlkr/button"

/** Puts the page on the clipboard as Markdown. The icon turns to a check for two seconds. */
export function CopyPage({ markdown }: { markdown: string }) {
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle")
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try { await navigator.clipboard.writeText(markdown); setState("copied") } catch { setState("failed") }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState("idle"), 2000)
  }
  return <>
    <Button variant="secondary" size="sm" className="doc-copy" onClick={copy} data-state={state}>
      {state === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}Copy page
    </Button>
    <span className="sr-only" role="status">{state === "copied" ? "Page copied as Markdown." : state === "failed" ? "Copy failed." : ""}</span>
  </>
}
