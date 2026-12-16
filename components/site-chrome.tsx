import Link from "next/link"
import { Plus } from "lucide-react"
import * as stylex from "@stylexjs/stylex"
import { getSearchItems } from "@/lib/search"
import { getDocsGroups } from "@/lib/docs-nav"
import { SiteSearch } from "@/components/site-search"
import { MainNav, SiteMenu } from "@/components/site-menu"
import { Button } from "@/registry/wlkr/button"
import { GithubStar } from "@/registry/wlkr/github-star"
import { ThemeToggle } from "@/registry/wlkr/theme-toggle"
import { media, space } from "../registry/wlkr/tokens.stylex"
import s from "./site-chrome.module.css"

/** Where the header's components sit. Their own styles win over the module's classes, so placement goes through xstyle. */
const layout = stylex.create({
  /** New stands a little apart from the tools before it. */
  new: { marginInlineStart: { default: space[2], [media.railDown]: space[1] } },
})

/** The site header: seven places in words, then search, GitHub, the theme and New. Nothing is drawn around any of it.
 *  Pass `searchHotkey={false}` on pages that already bind Cmd K to something else, and `newButton={false}` on the workbench pages, Create and Typeset. */
export async function SiteHeader({ searchHotkey = true, newButton = true }: { searchHotkey?: boolean; newButton?: boolean }) {
  const [searchItems, groups] = await Promise.all([getSearchItems(), getDocsGroups()])
  return <header className={s.header}>
    <SiteMenu groups={groups} />
    <MainNav />
    <div className={s.tools}>
      <div className={s.search}><SiteSearch hotkey={searchHotkey} items={searchItems} /></div>
      <GithubStar repository="wlkr-si/ui" count={null} className={s.github} />
      <ThemeToggle />
      {newButton && <Button asChild size="sm" xstyle={layout.new}><Link href="/create" prefetch={false}><Plus aria-hidden="true" />New</Link></Button>}
    </div>
  </header>
}

export function SiteFooter() {
  return <footer className={s.footer}>
    <p>Part of <a href="https://wlkr.si">WLKR.SI</a>. The source is on <a href="https://github.com/wlkr-si/ui">GitHub</a>.</p>
    <p><a href="/registry.json">Registry</a><Link href="/docs" prefetch={false}>Docs</Link><Link href="/docs/agents" prefetch={false}>For agents</Link></p>
  </footer>
}
