/** The Docs sidebar's order, in one place: the sidebar, the phone menu and previous and next all read it. */
import { getGroups, latestVersion } from "./catalog"

export type DocsLink = { href: string; name: string; search: string; fresh?: boolean; count?: number }
export type DocsGroup = { id: string; name: string; items: DocsLink[]; collapsible?: boolean }

export const sections: { href: string; name: string; keywords: string }[] = [
  { href: "/docs", name: "Introduction", keywords: "start overview about" },
  { href: "/installation", name: "Installation", keywords: "install setup shadcn cli" },
  { href: "/system", name: "Design system", keywords: "tokens colour type space radius motion" },
  { href: "/docs/changelog", name: "Changelog", keywords: "releases versions news" },
  { href: "/docs/agents", name: "For agents", keywords: "llms ai registry mcp" },
]

export const toolLinks: { href: string; name: string; keywords: string }[] = [
  { href: "/pixels", name: "Pixels", keywords: "draw mask pixel art" },
  { href: "/contrast", name: "Contrast", keywords: "colour wcag accessibility" },
  { href: "/animation", name: "Animation", keywords: "motion loader open lens" },
]

const link = (href: string, name: string, keywords: string, group: string): DocsLink =>
  ({ href, name, search: `${name} ${keywords} ${group}`.toLowerCase() })

/** Sections, Tools, then every component in its category. */
export async function getDocsGroups(): Promise<DocsGroup[]> {
  const [groups, fresh] = await Promise.all([getGroups(), latestVersion()])
  const total = groups.reduce((count, group) => count + group.items.length, 0)
  return [
    { id: "sections", name: "Sections", items: sections.map(page => link(page.href, page.name, page.keywords, "sections")) },
    { id: "tools", name: "Tools", items: toolLinks.map(page => link(page.href, page.name, page.keywords, "tools")) },
    { id: "components", name: "Components", items: [{ ...link("/components", "All components", "index catalog", "components"), count: total }] },
    ...groups.map(group => ({
      id: group.id,
      name: group.name,
      collapsible: true,
      items: group.items.map(entry => ({ ...link(`/components/${entry.slug}`, entry.name, entry.keywords.join(" "), group.name), fresh: entry.since === fresh })),
    })),
  ]
}

/** The page before and after `href` in sidebar order. */
export async function getNeighbours(href: string) {
  const order = (await getDocsGroups()).flatMap(group => group.items)
  const index = order.findIndex(item => item.href === href)
  return { previous: index > 0 ? order[index - 1] : undefined, next: index >= 0 ? order[index + 1] : undefined }
}
