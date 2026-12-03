import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getTemplates, SITE } from "@/lib/catalog"

const description = "Installable pages built with wlkr/ui components."
const image = { url: "/og/template.png", width: 1200, height: 630, alt: "wlkr/ui templates" }
export const metadata: Metadata = {
  title: "Templates",
  description,
  alternates: { canonical: `${SITE}/templates` },
  openGraph: { type: "website", url: `${SITE}/templates`, title: "Templates — wlkr/ui", description, images: [image] },
  twitter: { card: "summary_large_image", title: "Templates — wlkr/ui", description, images: [image] },
}

export default function TemplatesPage() {
  return <div className="doc-index">
    <header className="doc-head"><h1>Templates</h1></header>
    <ul className="catalog-grid doc-hero">
      {getTemplates().map(template => <li key={template.slug}>
        <Link href={`/templates/${template.slug}`} className="catalog-card" prefetch={false}>
          <span className="catalog-name items-center gap-(--wlkr-space-2)">{template.name}<ArrowUpRight className="size-(--wlkr-control-icon-md)" aria-hidden="true" /></span>
        </Link>
      </li>)}
    </ul>
  </div>
}
