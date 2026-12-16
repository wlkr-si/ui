import type { Metadata } from "next"
import { SITE } from "@/lib/catalog"
import { readDoc } from "@/lib/docs-content"
import { DocPageHeader, DocPager } from "@/components/docs/page-header"
import { Markdown } from "@/components/docs/markdown"

const description = "How an agent reads wlkr/ui: llms.txt, the registry JSON and the install commands."
export const metadata: Metadata = {
  title: "For agents",
  description,
  alternates: { canonical: `${SITE}/docs/agents` },
  openGraph: { type: "article", url: `${SITE}/docs/agents`, siteName: "wlkr/ui", title: "For agents — wlkr/ui", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "wlkr/ui component gallery" }] },
}

export default async function Page() {
  const doc = await readDoc("agents")
  return <div className="doc">
    <article className="doc-article doc-prose">
      <DocPageHeader href="/docs/agents" title={doc.title} lede={doc.lede} markdown={doc.markdown} />
      <Markdown source={doc.body} />
      <DocPager href="/docs/agents" />
    </article>
  </div>
}
