import Link from "next/link"
import { getCatalog } from "@/lib/catalog"
import { SiteSearch } from "@/components/site-search"
import { Button } from "@/registry/wlkr/button"
import { GithubStar } from "@/registry/wlkr/github-star"
import { ThemeToggle } from "@/registry/wlkr/theme-toggle"
import s from "./site-chrome.module.css"

const nav = [
  ["Home", "/"], ["Components", "/components"], ["Templates", "/templates"], ["System", "/system"],
  ["Pixels", "/pixels"], ["Contrast", "/contrast"], ["Animation", "/animation"], ["Install", "/installation"],
] as const

/** The site header: words for navigation, a search that is only its placeholder until used, and nothing drawn around either.
 *  Pass `searchHotkey={false}` on pages that already bind Cmd K to something else. */
export async function SiteHeader({ searchHotkey = true }: { searchHotkey?: boolean }) {
  const catalog = await getCatalog()
  return <header className={s.header}>
    <nav className={s.nav} aria-label="Main navigation">
      {nav.map(([label, href]) => <Button key={href} asChild variant="ghost" size="sm"><Link href={href} prefetch={false}>{label}</Link></Button>)}
    </nav>
    <div className={s.tools}>
      <div className={s.search}><SiteSearch hotkey={searchHotkey} components={catalog.map(entry => ({ slug: entry.slug, name: entry.name }))} /></div>
      <GithubStar repository="wlkr-si/ui" count={0} />
      <ThemeToggle />
    </div>
  </header>
}

export function SiteFooter() {
  return <footer className={s.footer}>
    <p>Part of <a href="https://wlkr.si">WLKR.SI</a>. The source is on <a href="https://github.com/wlkr-si/ui">GitHub</a>.</p>
    <p><a href="/registry.json">Registry</a><Link href="/installation" prefetch={false}>Installation</Link><a href="/llms.txt">For agents</a></p>
  </footer>
}
