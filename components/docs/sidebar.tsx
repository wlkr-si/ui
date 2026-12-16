"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ChevronDown, Search, X } from "lucide-react"
import type { DocsGroup } from "@/lib/docs-nav"
import { Shortcut } from "@/registry/wlkr/shortcut"

/** The one Docs sidebar: Sections, Tools, then the components by category. Filters as you type; Enter opens the first match. */
export function DocsSidebar({ groups }: { groups: DocsGroup[] }) {
  const pathname = usePathname()
  const router = useRouter()
  const [query, setQuery] = React.useState("")
  const [closed, setClosed] = React.useState<string[]>([])
  const input = React.useRef<HTMLInputElement>(null)
  const nav = React.useRef<HTMLElement>(null)
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const visible = groups.map(group => ({ ...group, items: words.length ? group.items.filter(item => words.every(word => item.search.includes(word))) : group.items })).filter(group => group.items.length > 0)
  const matches = visible.reduce((count, group) => count + group.items.length, 0)
  const first = visible[0]?.items[0]

  // Bring the current page into view only when it is out of sight, and never scroll the page itself.
  React.useEffect(() => {
    const scroller = nav.current
    const current = scroller?.querySelector<HTMLElement>("[aria-current=page]")
    if (!scroller || !current) return
    const box = scroller.getBoundingClientRect(), item = current.getBoundingClientRect()
    if (item.top < box.top || item.bottom > box.bottom) scroller.scrollTop += item.top - box.top - (box.height - item.height) / 2
  }, [pathname])

  const focusSearch = () => requestAnimationFrame(() => { input.current?.focus(); input.current?.select() })

  return <aside className="docs-sidebar" aria-label="Docs">
    <form className="docs-filter" role="search" onSubmit={event => { event.preventDefault(); if (words.length && first) { router.push(first.href); setQuery("") } }}>
      <Search aria-hidden="true" />
      <label className="sr-only" htmlFor="docs-filter">Filter the docs</label>
      <input ref={input} id="docs-filter" type="search" placeholder="Filter…" autoComplete="off" spellCheck={false} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === "Escape" && query) { event.preventDefault(); setQuery("") } }} />
      <Shortcut className="docs-filter-hint" keys="mod+k" size="sm" hidden={query !== ""} onTrigger={focusSearch} />
      {query && <button type="button" className="docs-filter-clear" aria-label="Clear filter" onClick={() => { setQuery(""); input.current?.focus() }}><X aria-hidden="true" /></button>}
    </form>
    <nav ref={nav} className="docs-nav" aria-label="Docs pages">
      {visible.map(group => {
        const collapsed = group.collapsible && !words.length && closed.includes(group.id)
        return <section key={group.id} className="docs-nav-group" data-sub={group.collapsible || undefined}>
          {group.collapsible
            ? <h3><button type="button" aria-expanded={!collapsed} onClick={() => setClosed(current => current.includes(group.id) ? current.filter(id => id !== group.id) : [...current, group.id])}>{group.name}<ChevronDown aria-hidden="true" /></button></h3>
            : <h2>{group.name}</h2>}
          {!collapsed && <ul>
            {group.items.map(item => <li key={item.href}><Link href={item.href} prefetch={false} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setQuery("")}>
              <span className="docs-nav-name">{item.name}</span>
              {item.fresh && <span className="docs-new">New</span>}
              {item.count !== undefined && <span className="docs-count">{item.count}</span>}
            </Link></li>)}
          </ul>}
        </section>
      })}
      {words.length > 0 && matches === 0 && <p className="docs-nav-empty">Nothing by that name.</p>}
    </nav>
    <p className="sr-only" role="status">{words.length ? `${matches} matching ${matches === 1 ? "page" : "pages"}` : ""}</p>
  </aside>
}
