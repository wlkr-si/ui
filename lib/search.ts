/** Everything the header search finds: the site's pages, components, charts and blocks, each with where it opens. */
import { getBlockKinds, getBlocks, getCatalog } from "./catalog"
import { chartHref, isChart } from "./charts"
import { sections, toolLinks } from "./docs-nav"

export type SearchItem = { id: string; label: string; group: string; href: string }

const pages = [
  ...sections.map(page => ({ href: page.href, name: page.name })),
  ...toolLinks.map(page => ({ href: page.href, name: page.name })),
  { href: "/components", name: "Components" },
  { href: "/blocks", name: "Blocks" },
  { href: "/charts", name: "Charts" },
  { href: "/typeset", name: "Typeset" },
  { href: "/create", name: "Create" },
]

export async function getSearchItems(): Promise<SearchItem[]> {
  const catalog = await getCatalog()
  const kinds = new Set(getBlockKinds().map(kind => kind.id))
  return [
    ...pages.map(page => ({ id: `page:${page.href}`, label: page.name, group: "Pages", href: page.href })),
    ...catalog.filter(entry => !isChart(entry.slug)).map(entry => ({ id: entry.slug, label: entry.name, group: "Components", href: `/components/${entry.slug}` })),
    ...catalog.filter(entry => isChart(entry.slug)).map(entry => ({ id: entry.slug, label: entry.name, group: "Charts", href: chartHref(entry.slug) })),
    ...getBlocks().filter(block => kinds.has(block.kind)).map(block => ({ id: `block:${block.slug}`, label: block.name, group: "Blocks", href: `/blocks/${block.kind}#${block.slug}` })),
  ]
}
