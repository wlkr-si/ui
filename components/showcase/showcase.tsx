import Link from "next/link"
import type * as React from "react"
import { ArrowRight } from "lucide-react"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"
import s from "./showcase.module.css"

/** The showcase skeleton that Blocks and Charts share: header, then a page of
 *  <ShowcaseHero>, <ShowcaseNav> and <ShowcaseBody>, then the footer.
 *
 *  <Showcase>
 *    <ShowcaseHero title="…" lede="…" actions={…} />
 *    <ShowcaseNav id="charts" label="Chart types" links={[{ href, label, current }]} end={…} />
 *    <ShowcaseBody>…</ShowcaseBody>
 *  </Showcase>
 */
export function Showcase({ children }: { children: React.ReactNode }) {
  return <div className={s.page}>
    <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>
    <SiteHeader />
    <main id="content" className={s.main} tabIndex={-1}>{children}</main>
    <SiteFooter />
  </div>
}

/** The centred page title: an optional announcement link, the title, one line of lede and up to two actions. */
export function ShowcaseHero({ announcement, title, lede, actions }: {
  announcement?: { href: string; label: string }
  title: React.ReactNode
  lede: React.ReactNode
  /** Usually a primary Button that jumps to the tab row, then a ghost Button. */
  actions?: React.ReactNode
}) {
  return <section className={`${s.container} ${s.hero}`}>
    {announcement && <Link className={s.announce} href={announcement.href} prefetch={false}>{announcement.label}<ArrowRight aria-hidden="true" /></Link>}
    <h1>{title}</h1>
    <p className={s.lede}>{lede}</p>
    {actions && <div className={s.actions}>{actions}</div>}
  </section>
}

export type ShowcaseLink = { href: string; label: string; current?: boolean }

/** The tab row under the hero. Its id is the anchor the hero's first button jumps to. Tabs are links, one per page;
 *  the current one is marked. `end` sits at the right and shows from 1024px. */
export function ShowcaseNav({ id, label, links, end }: { id: string; label: string; links: ShowcaseLink[]; end?: React.ReactNode }) {
  return <div id={id} className={`${s.container} ${s.nav} ${s.anchor}`}>
    <nav className={s.tabs} aria-label={label}>
      {links.map(link => <Link key={link.href} className={s.tab} href={link.href} prefetch={false} aria-current={link.current ? "page" : undefined}>{link.label}</Link>)}
    </nav>
    {end && <div className={s.end}>{end}</div>}
  </div>
}

/** The content under the tab row: a column with wide gaps between its children. `flow="charts"` spaces it as the
 *  reference's charts page (no top padding, 24px under); the default spaces it as its blocks page. */
export function ShowcaseBody({ children, className, flow }: { children: React.ReactNode; className?: string; flow?: "charts" }) {
  return <div className={`${s.container} ${s.body}${className ? ` ${className}` : ""}`} data-flow={flow}>{children}</div>
}

/** Give an element inside a showcase page this class so a link to its id lands below the header. */
export const showcaseAnchor = s.anchor
