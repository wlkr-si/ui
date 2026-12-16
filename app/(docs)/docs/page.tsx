import type { Metadata } from "next"
import { SITE } from "@/lib/catalog"
import { readDoc } from "@/lib/docs-content"
import { DocPageHeader, DocPager } from "@/components/docs/page-header"
import { Markdown } from "@/components/docs/markdown"

const description = "What wlkr/ui is, how the site is organised and where to start."
export const metadata: Metadata = {
  title: "Introduction",
  description,
  alternates: { canonical: `${SITE}/docs` },
  openGraph: { type: "article", url: `${SITE}/docs`, siteName: "wlkr/ui", title: "Introduction — wlkr/ui", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "wlkr/ui component gallery" }] },
}

export default async function Page() {
  const doc = await readDoc("introduction")
  return <div className="doc">
    <article className="doc-article doc-prose">
      <DocPageHeader href="/docs" title={doc.title} lede={doc.lede} markdown={doc.markdown} />
      <Markdown source={doc.body} />
      <DocPager href="/docs" />
    </article>
  </div>
}
