import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ChartsPage } from "@/components/charts/charts-page"
import { getCatalog, SITE } from "@/lib/catalog"
import { chartTabs } from "@/lib/charts"

type Props = { params: Promise<{ type: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return chartTabs.map(tab => ({ type: tab.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params
  const tab = chartTabs.find(item => item.id === type)
  if (!tab) return {}
  // The first tab is what /charts shows, so that address is its canonical one.
  const url = tab === chartTabs[0] ? `${SITE}/charts` : `${SITE}/charts/${tab.id}`
  const catalog = await getCatalog()
  const title = tab.slugs.map(slug => catalog.find(entry => entry.slug === slug)?.name ?? slug).join(" and ")
  const description = `${title} from wlkr/ui: live examples that answer the pointer and the keyboard, their code, install line, props and accessibility notes.`
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `wlkr/ui ${title.toLowerCase()}` }
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "wlkr/ui", title: `${title} — wlkr/ui`, description, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} — wlkr/ui`, description, images: [image] },
  }
}

export default async function ChartTypePage({ params }: Props) {
  const { type } = await params
  const tab = chartTabs.find(item => item.id === type)
  if (!tab) notFound()
  return <ChartsPage tab={tab} />
}
