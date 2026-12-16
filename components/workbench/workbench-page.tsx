import type * as React from "react"
import s from "./workbench.module.css"

/** The page frame for a workbench: the header, then the workbench filling the rest of the window, with no footer.
 *  Pass the site header as `header`; `id` is the skip-link target. */
export function WorkbenchPage({ header, id, children }: { header: React.ReactNode; id: string; children: React.ReactNode }) {
  return <div className={s.page}>
    <a href={`#${id}`} className="sr-only focus:not-sr-only">Skip to the workbench</a>
    {header}
    <main className={s.main} id={id} tabIndex={-1} data-slot="designer">{children}</main>
  </div>
}
