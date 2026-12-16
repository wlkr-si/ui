import * as React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { getNeighbours } from "@/lib/docs-nav"
import { Button } from "@/registry/wlkr/button"
import { CopyPage } from "@/components/docs/copy-page"

/** The top of every docs page: title, Copy page and the arrows to the pages either side in the sidebar, then the lede. */
export async function DocPageHeader({ href, title, lede, eyebrow, markdown }: { href: string; title: React.ReactNode; lede?: React.ReactNode; eyebrow?: React.ReactNode; markdown: string }) {
  const { previous, next } = await getNeighbours(href)
  return <header className="doc-head">
    {eyebrow && <p className="doc-eyebrow">{eyebrow}</p>}
    <div className="doc-head-row">
      <h1>{title}</h1>
      <div className="doc-head-actions">
        <CopyPage markdown={markdown} />
        <nav className="doc-head-pager" aria-label="Previous and next page">
          {previous && <Button asChild variant="secondary" size="icon-sm" aria-label={`Previous: ${previous.name}`}><Link href={previous.href} prefetch={false}><ArrowLeft aria-hidden="true" /></Link></Button>}
          {next && <Button asChild variant="secondary" size="icon-sm" aria-label={`Next: ${next.name}`}><Link href={next.href} prefetch={false}><ArrowRight aria-hidden="true" /></Link></Button>}
        </nav>
      </div>
    </div>
    {lede && <p className="doc-lede">{lede}</p>}
  </header>
}

/** The foot of every docs page: the previous and next page by name. */
export async function DocPager({ href }: { href: string }) {
  const { previous, next } = await getNeighbours(href)
  return <nav className="doc-pager" aria-label="More pages">
    {previous && <Button asChild variant="secondary" size="sm"><Link href={previous.href} prefetch={false} rel="prev"><ArrowLeft aria-hidden="true" />{previous.name}</Link></Button>}
    {next && <Button asChild variant="secondary" size="sm" className="doc-pager-next"><Link href={next.href} prefetch={false} rel="next">{next.name}<ArrowRight aria-hidden="true" /></Link></Button>}
  </nav>
}
