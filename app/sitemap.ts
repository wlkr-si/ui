import type { MetadataRoute } from "next"
import { getBlockKinds, getComponents, SITE } from "@/lib/catalog"
import { chartTabs } from "@/lib/charts"

export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/docs", "/docs/changelog", "/docs/agents", "/components", "/blocks", "/installation", "/system", "/pixels", "/contrast", "/animation", "/typeset", "/charts", "/create"]
  const catalog = await getComponents()
  return [
    ...pages.map(path => ({ url: `${SITE}${path || "/"}` })),
    ...catalog.map(entry => ({ url: `${SITE}/components/${entry.slug}` })),
    // The first tab is /charts itself.
    ...chartTabs.slice(1).map(tab => ({ url: `${SITE}/charts/${tab.id}` })),
    ...getBlockKinds().map(kind => ({ url: `${SITE}/blocks/${kind.id}` })),
  ]
}
