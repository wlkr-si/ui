import { readFile } from "node:fs/promises"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCatalog, getTemplates, installTarget, SITE } from "@/lib/catalog"
import { highlightCode } from "@/lib/highlight-code"
import { CodePanel } from "@/components/code-panel"
import { InstallCommand } from "@/components/docs/install-command"
import { TemplatePreview } from "./template-preview"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return getTemplates().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = getTemplates().find(item => item.slug === slug)
  if (!entry) return {}
  const url = `${SITE}/templates/${slug}`
  const title = `${entry.name} — wlkr/ui`
  const image = { url: `/og/template-${slug}.png`, width: 1200, height: 630, alt: `${entry.name}, a wlkr/ui template` }
  return {
    title: entry.name,
    description: entry.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: entry.summary, images: [image] },
    twitter: { card: "summary_large_image", title, description: entry.summary, images: [image] },
  }
}

export default async function TemplatePage({ params }: Props) {
  const { slug } = await params
  const entry = getTemplates().find(item => item.slug === slug)
  if (!entry) notFound()
  const catalog = await getCatalog()
  const components = entry.components.map(slug => catalog.find(item => item.slug === slug)).filter(item => item !== undefined)
  const sources = await Promise.all(entry.files.map(async ({ path, target }) => {
    const source = await readFile(`registry/templates/${slug}/${path}`, "utf8")
    const code = source.replaceAll("@/registry/wlkr/", "@/components/wlkr/").trimEnd()
    return { code, filename: target, markup: await highlightCode(code) }
  }))

  return <article className="doc-article doc-index">
    <header className="doc-head">
      <p className="doc-eyebrow"><Link href="/templates" prefetch={false}>Templates</Link></p>
      <h1>{entry.name}</h1>
    </header>
    <div className="doc-hero"><TemplatePreview label={entry.name} url={`/templates/${slug}/preview`} /></div>
    <section aria-labelledby="template-installation">
      <h2 id="template-installation">Installation</h2>
      <InstallCommand target={installTarget(entry)} />
    </section>
    <section aria-labelledby="template-components">
      <h2 id="template-components">Components</h2>
      <ul className="flex flex-wrap gap-(--wlkr-space-4)">
        {components.map(component => <li key={component.slug}>
          <Link className="text-link" href={`/components/${component.slug}`} prefetch={false}>{component.name}</Link>
        </li>)}
      </ul>
    </section>
    <section aria-labelledby="template-source">
      <h2 id="template-source">Source</h2>
      <div className="grid gap-(--wlkr-space-4)">
        {sources.map(({ code, filename, markup }) => <CodePanel key={filename} filename={filename} language={filename.endsWith(".tsx") ? "tsx" : "ts"} code={code} highlightedCode={markup} />)}
        <p className="doc-links"><a className="text-link" href={`/r/${slug}.json`}>Registry JSON</a></p>
      </div>
    </section>
  </article>
}
