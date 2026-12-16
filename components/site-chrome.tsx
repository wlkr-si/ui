import Link from "next/link"
import { Plus } from "lucide-react"
import { getCatalog } from "@/lib/catalog"
import { getDocsGroups } from "@/lib/docs-nav"
import { SiteSearch } from "@/components/site-search"
import { MainNav, SiteMenu } from "@/components/site-menu"
import { Button } from "@/registry/wlkr/button"
import { GithubStar } from "@/registry/wlkr/github-star"
import { ThemeToggle } from "@/registry/wlkr/theme-toggle"
import s from "./site-chrome.module.css"

/** The site header: seven places in words, then search, GitHub, the theme and New. Nothing is drawn around any of it.
 *  Pass `searchHotkey={false}` on pages that already bind Cmd K to something else. */
export async function SiteHeader({ searchHotkey = true }: { searchHotkey?: boolean }) {
  const [catalog, groups] = await Promise.all([getCatalog(), getDocsGroups()])
  return <header className={s.header}>
    <SiteMenu groups={groups} />
    <MainNav />
    <div className={s.tools}>
      <div className={s.search}><SiteSearch hotkey={searchHotkey} components={catalog.map(entry => ({ slug: entry.slug, name: entry.name }))} /></div>
      <GithubStar repository="wlkr-si/ui" count={null} className={s.github} />
      <ThemeToggle className={s.theme} />
      <Button asChild size="sm" className={s.new}><Link href="/create" prefetch={false}><Plus aria-hidden="true" />New</Link></Button>
    </div>
  </header>
}

export function SiteFooter() {
  return <footer className={s.footer}>
    <p>Part of <a href="https://wlkr.si">WLKR.SI</a>. The source is on <a href="https://github.com/wlkr-si/ui">GitHub</a>.</p>
    <p><a href="/registry.json">Registry</a><Link href="/docs" prefetch={false}>Docs</Link><Link href="/docs/agents" prefetch={false}>For agents</Link></p>
  </footer>
}
