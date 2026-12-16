/** Build-time catalog. `pnpm registry:build` regenerates the index from registry/meta; nothing here lists components by hand. */
import { metas } from "./catalog-metas"
import { templates } from "./catalog-templates"
import { isChart } from "./charts"
import { blockKinds, categories, type BlockEntry, type BlockKind, type CatalogEntry, type CategoryId } from "./component-meta"

export const SITE = "https://ui.wlkr.si"
export const REPOSITORY = "https://github.com/wlkr-si/ui"

/** Already in catalog order: category, then `order`, then name. */
const catalog: CatalogEntry[] = metas.map(([slug, meta]) => ({ ...meta, slug }))

export async function getCatalog(): Promise<CatalogEntry[]> {
  return catalog
}

/** The catalog without the chart parts, which live on /charts (lib/charts.ts): what Components lists and counts. */
export async function getComponents(): Promise<CatalogEntry[]> {
  return catalog.filter(entry => !isChart(entry.slug))
}

export type CatalogGroup = { id: CategoryId; name: string; items: CatalogEntry[] }

export async function getGroups(): Promise<CatalogGroup[]> {
  const components = await getComponents()
  return categories.map(category => ({ ...category, items: components.filter(entry => entry.category === category.id) })).filter(group => group.items.length > 0)
}

/** The newest `since` across components and blocks marks what is new. */
export async function latestVersion() {
  return [...catalog, ...templates].map(entry => entry.since).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).at(-1) ?? ""
}

/** Every block, in folder order. Read from registry/templates, the folder name the registry keeps. */
export function getBlocks() {
  return templates
}

export function getBlock(slug: string) {
  return templates.find(block => block.slug === slug)
}

/** Kinds that have at least one block, in tab order. */
export function getBlockKinds() {
  return blockKinds.filter(kind => templates.some(block => block.kind === kind.id))
}

export function getBlocksOfKind(kind: BlockKind) {
  return templates.filter(block => block.kind === kind)
}

/** What /blocks shows: the featured blocks, or every block while none is featured. */
export function getFeaturedBlocks() {
  const featured = templates.filter(block => block.featured)
  return featured.length ? featured : templates
}

export function installTarget(entry: CatalogEntry | BlockEntry) {
  return ("install" in entry ? entry.install : undefined) ?? `${SITE}/r/${entry.slug}.json`
}
