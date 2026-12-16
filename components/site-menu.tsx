"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { DocsGroup } from "@/lib/docs-nav"
import { Button } from "@/registry/wlkr/button"
import s from "./site-chrome.module.css"

/** The seven places, in the agreed order. */
export const mainNav = [
  { name: "Home", href: "/" },
  { name: "Docs", href: "/docs" },
  { name: "Components", href: "/components" },
  { name: "Blocks", href: "/blocks" },
  { name: "Charts", href: "/charts" },
  { name: "Typeset", href: "/typeset" },
  { name: "Create", href: "/create" },
] as const

const docsPaths = ["/docs", "/installation", "/system", "/pixels", "/contrast", "/animation"]
const under = (pathname: string, base: string) => pathname === base || pathname.startsWith(base + "/")

/** Which header entry the page belongs to. */
export function activeEntry(pathname: string) {
  if (pathname === "/") return "/"
  if (docsPaths.some(base => under(pathname, base))) return "/docs"
  return mainNav.find(entry => entry.href !== "/" && under(pathname, entry.href))?.href
}

/** The header's row of words. The current section reads in full ink. */
export function MainNav() {
  const active = activeEntry(usePathname())
  return <nav className={s.nav} aria-label="Main">
    {mainNav.map(entry => <Button key={entry.href} asChild variant="ghost" size="sm">
      <Link href={entry.href} prefetch={false} aria-current={active === entry.href ? "page" : undefined}>{entry.name}</Link>
    </Button>)}
  </nav>
}

/** Below 1100px the row of words folds into Menu: a panel under the header with every place and every docs page. */
export function SiteMenu({ groups }: { groups: DocsGroup[] }) {
  const pathname = usePathname()
  const active = activeEntry(pathname)
  const panel = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState(false)
  const close = () => { if (panel.current?.matches(":popover-open")) panel.current.hidePopover() }

  React.useEffect(() => {
    const node = panel.current
    if (!node) return
    const toggle = (event: Event) => setOpen((event as ToggleEvent).newState === "open")
    node.addEventListener("toggle", toggle)
    return () => node.removeEventListener("toggle", toggle)
  }, [])
  React.useEffect(close, [pathname])

  const sections = [{ id: "menu", name: "Menu", items: mainNav.map(entry => ({ href: entry.href, name: entry.name })) }, ...groups]
  return <>
    <Button variant="ghost" size="sm" className={s.menuTrigger} popoverTarget="site-menu" aria-expanded={open} aria-controls="site-menu" data-open={open || undefined}>
      <svg className={s.menuIcon} viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5h11" /><path d="M2.5 10.5h11" /></svg>Menu
    </Button>
    <div ref={panel} id="site-menu" popover="auto" className={s.menu} aria-label="Site menu">
      <div className={s.menuBody}>
        {sections.map(group => <section key={group.id} className={s.menuGroup} data-sub={"collapsible" in group && group.collapsible ? true : undefined}>
          <h2>{group.name}</h2>
          <ul>{group.items.map(item => <li key={item.href}>
            <Link href={item.href} prefetch={false} onClick={close} aria-current={(group.id === "menu" ? active === item.href : pathname === item.href) ? "page" : undefined}>{item.name}</Link>
          </li>)}</ul>
        </section>)}
      </div>
    </div>
  </>
}
