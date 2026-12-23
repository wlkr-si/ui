import type * as React from "react"
import { SiteFooter } from "@/components/site-chrome"
import s from "./workbench.module.css"

export function WorkbenchPage({ header, id, children }: { header: React.ReactNode; id: string; children: React.ReactNode }) {
  return <><div className={s.page}>
    <a href={`#${id}`} className="sr-only focus:not-sr-only">Skip to the workbench</a>
    {header}
    <main className={s.main} id={id} tabIndex={-1} data-slot="designer">{children}</main>
  </div>
  <SiteFooter /></>
}
