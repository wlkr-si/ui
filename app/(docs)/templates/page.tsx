import type { Metadata } from "next"
import { getTemplates, SITE } from "@/lib/catalog"
import { TemplateCard } from "./template-card"
import styles from "./template-card.module.css"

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
    <ul className={`doc-hero ${styles.grid}`}>
      {getTemplates().map(template => <li key={template.slug}>
        <TemplateCard slug={template.slug} name={template.name} />
      </li>)}
    </ul>
  </div>
}
