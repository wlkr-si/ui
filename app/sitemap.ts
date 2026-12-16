import type { MetadataRoute } from "next"
import { getBlockKinds, getCatalog, SITE } from "@/lib/catalog"

export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/docs", "/docs/changelog", "/docs/agents", "/components", "/blocks", "/installation", "/system", "/pixels", "/contrast", "/animation", "/typeset"]
  const catalog = await getCatalog()
  return [
    ...pages.map(path => ({ url: `${SITE}${path || "/"}` })),
    ...catalog.map(entry => ({ url: `${SITE}/components/${entry.slug}` })),
    ...getBlockKinds().map(kind => ({ url: `${SITE}/blocks/${kind.id}` })),
  ]
}
