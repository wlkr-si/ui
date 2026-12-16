import type { Metadata } from "next"
import { ChartsPage } from "@/components/charts/charts-page"
import { SITE } from "@/lib/catalog"
import { chartTabs } from "@/lib/charts"

const description = "Every wlkr/ui chart by type: live examples that answer the pointer and the keyboard, their code, install line, props and accessibility notes."
const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "wlkr/ui charts" }
export const metadata: Metadata = {
  title: "Charts",
  description,
  alternates: { canonical: `${SITE}/charts` },
  openGraph: { type: "website", url: `${SITE}/charts`, siteName: "wlkr/ui", title: "Charts — wlkr/ui", description, images: [image] },
  twitter: { card: "summary_large_image", title: "Charts — wlkr/ui", description, images: [image] },
}

/** /charts opens on the first tab, as the header's Charts link does on the reference. */
export default function Charts() {
  return <ChartsPage tab={chartTabs[0]} />
}
