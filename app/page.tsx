import { getCatalog, getComponents } from "@/lib/catalog"
import { LegacyLinks } from "@/components/docs/legacy-links"
import { Home } from "@/components/home/home"
import { SiteHeader, SiteFooter } from "@/components/site-chrome"

export default async function HomePage() {
  const [catalog, components] = await Promise.all([getCatalog(), getComponents()])
  return <>
    <a href="#home" className="sr-only focus:not-sr-only">Skip to content</a>
    <LegacyLinks slugs={catalog.map(entry => entry.slug)} />
    <SiteHeader />
    <Home count={components.length} />
    <SiteFooter />
  </>
}
