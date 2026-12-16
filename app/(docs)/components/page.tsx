import type { Metadata } from "next"
import { getComponents, getGroups, latestVersion, SITE } from "@/lib/catalog"
import { CatalogGrid } from "@/components/docs/catalog-grid"
import { DocPageHeader, DocPager } from "@/components/docs/page-header"

const description = "Every wlkr/ui component, grouped by what it does. Copy the source into your project with the shadcn CLI."
export const metadata: Metadata = {
  title: "Components",
  description,
  alternates: { canonical: `${SITE}/components` },
  openGraph: { type: "website", url: `${SITE}/components`, siteName: "wlkr/ui", title: "Components", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "wlkr/ui component gallery" }] },
}

export default async function Components() {
  const [components, groups, fresh] = await Promise.all([getComponents(), getGroups(), latestVersion()])
  return <div className="doc"><div className="doc-article">
    <DocPageHeader href="/components" title="Components" lede={description} eyebrow={<span>{components.length} components</span>} markdown={[
      "# Components", description,
      ...groups.map(group => `## ${group.name}\n\n${group.items.map(entry => `- [${entry.name}](${SITE}/components/${entry.slug}): ${entry.description}`).join("\n")}`),
    ].join("\n\n") + "\n"} />
    <CatalogGrid groups={groups} fresh={fresh} />
    <DocPager href="/components" />
  </div></div>
}
