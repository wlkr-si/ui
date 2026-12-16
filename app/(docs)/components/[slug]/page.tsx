import { readFile } from "node:fs/promises"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getCatalog, installTarget, latestVersion, REPOSITORY, SITE } from "@/lib/catalog"
import { demos } from "@/lib/catalog-demos"
import { examples } from "@/lib/catalog-examples"
import { categories } from "@/lib/component-meta"
import { highlightCode } from "@/lib/highlight-code"
import { CodePanel } from "@/components/code-panel"
import { SourcePanel } from "@/components/docs/source-panel"
import { InstallCommand } from "@/components/docs/install-command"
import { Preview } from "@/components/docs/preview"
import { ScrollSpy } from "@/registry/wlkr/scroll-spy"
import { DocPageHeader, DocPager } from "@/components/docs/page-header"
import { PaletteNote } from "@/components/docs/palette-note"
import { ApiTables, BehaviourNotes, exampleSource, rich } from "@/components/docs/component-sections"
import { chartHref } from "@/lib/charts"
import type { CatalogEntry } from "@/lib/component-meta"

type Props = { params: Promise<{ slug: string }> }

/** The page as Markdown for Copy page: install, usage, examples, API and behaviour. */
function componentMarkdown(entry: CatalogEntry, target: string, examples: { title: string; description: string; code: string }[]) {
  const fence = (code: string, language: string) => "```" + language + "\n" + code.trimEnd() + "\n```"
  const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ")
  return [
    `# ${entry.name}`,
    entry.description,
    "## Installation",
    fence(`pnpm dlx shadcn@latest add ${target}`, "sh"),
    "## Usage",
    fence(entry.usage, "tsx"),
    ...(examples.length ? ["## Examples", ...examples.map(example => `### ${example.title}\n\n${example.description}\n\n${fence(example.code, "tsx")}`)] : []),
    ...(entry.api.some(table => table.props.length) ? ["## API", ...entry.api.filter(table => table.props.length).map(table => [
      ...(table.title ? [`### ${table.title}`] : []),
      `| ${table.columns?.name ?? "Prop"} | ${table.columns?.type ?? "Type"} | Default | Description |\n| --- | --- | --- | --- |\n` +
        table.props.map(prop => `| \`${prop.name}\` | \`${cell(prop.type)}\` | ${prop.default ? `\`${cell(prop.default)}\`` : ""} | ${cell(prop.description)} |`).join("\n"),
    ].join("\n\n"))] : []),
    ...(entry.notes.length ? ["## Behaviour", entry.notes.map(note => `- ${note}`).join("\n")] : []),
  ].join("\n\n") + "\n"
}

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getCatalog()).map(entry => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = (await getCatalog()).find(item => item.slug === slug)
  if (!entry) return {}
  const url = `${SITE}/components/${slug}`
  const image = { url: `/og/${slug}.png`, width: 1200, height: 630, type: "image/png", alt: `${entry.name}, a wlkr/ui component` }
  return {
    title: entry.name,
    description: entry.summary,
    keywords: entry.keywords,
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: "wlkr/ui", title: `${entry.name} — wlkr/ui`, description: entry.summary, images: [image] },
    twitter: { card: "summary_large_image", title: `${entry.name} — wlkr/ui`, description: entry.summary, images: [image] },
  }
}

export default async function ComponentPage({ params }: Props) {
  const { slug } = await params
  const catalog = await getCatalog()
  const index = catalog.findIndex(item => item.slug === slug)
  if (index < 0) notFound()
  const entry = catalog[index]
  const category = categories.find(item => item.id === entry.category)
  const sourcePath = entry.source === null ? null : entry.source ?? `registry/wlkr/${slug}.tsx`
  const language = sourcePath?.endsWith(".css") ? "css" : "tsx"
  const source = sourcePath ? await readFile(`${process.cwd()}/${sourcePath}`, "utf8") : null
  const [usageMarkup, sourceMarkup, fresh] = await Promise.all([highlightCode(entry.usage, "tsx"), source ? highlightCode(source, language) : null, latestVersion()])
  const Demo = demos[slug]
  const hero = await exampleSource(`components/demos/${slug}-demo.tsx`)
  const exampleList = await Promise.all((entry.examples ?? []).map(async example => ({ ...example, Component: examples[slug][example.id], ...(await exampleSource(`components/examples/${slug}/${example.id}.tsx`)) })))
  const target = installTarget(entry)
  const related = (entry.related ?? []).map(name => catalog.find(item => item.slug === name)).filter(item => item !== undefined)
  const sections = [
    { id: "installation", label: "Installation" },
    { id: "usage", label: "Usage" },
    ...(exampleList.length ? [{ id: "examples", label: "Examples" }] : []),
    ...(entry.api.some(table => table.props.length) ? [{ id: "api", label: "API" }] : []),
    ...(entry.notes.length ? [{ id: "behaviour", label: "Behaviour" }] : []),
    ...(source ? [{ id: "source", label: "Source" }] : []),
  ]

  return <div className="doc">
    <article className="doc-article">
      <DocPageHeader href={`/components/${slug}`} title={entry.name} lede={entry.description} markdown={componentMarkdown(entry, target, exampleList)} eyebrow={<><Link href={`/components#${entry.category}`} prefetch={false}>{category?.name}</Link>{entry.origin && <span>{entry.origin}</span>}{entry.since === fresh && <span className="docs-new">New</span>}</>} />

      {!entry.system && <PaletteNote />}

      <div className="doc-hero"><Preview variant={entry.stage} label={entry.name} code={hero.code} highlightedCode={hero.markup}><Demo /></Preview></div>

      <section id="installation" aria-labelledby="installation-title">
        <h2 id="installation-title">Installation</h2>
        <InstallCommand target={target} />
      </section>

      <section id="usage" aria-labelledby="usage-title">
        <h2 id="usage-title">Usage</h2>
        <CodePanel code={entry.usage} highlightedCode={usageMarkup} filename={`${slug}-example.tsx`} language="tsx" />
      </section>

      {exampleList.length > 0 && <section id="examples" aria-labelledby="examples-title">
        <h2 id="examples-title">Examples</h2>
        {exampleList.map(({ id, title, description, stage, Component, code, markup }) => <div key={id} id={`example-${id}`} className="doc-example">
          <h3>{title}</h3>
          <p>{rich(description)}</p>
          <Preview fit variant={stage} label={`${entry.name}: ${title}`} code={code} highlightedCode={markup}><Component /></Preview>
        </div>)}
      </section>}

      {sections.some(section => section.id === "api") && <section id="api" aria-labelledby="api-title">
        <h2 id="api-title">API</h2>
        <ApiTables entry={entry} />
      </section>}

      {entry.notes.length > 0 && <section id="behaviour" aria-labelledby="behaviour-title">
        <h2 id="behaviour-title">Behaviour</h2>
        <BehaviourNotes entry={entry} />
      </section>}

      {source && sourcePath && <section id="source" aria-labelledby="source-title">
        <h2 id="source-title">Source</h2>
        <SourcePanel code={source} highlightedCode={sourceMarkup ?? undefined} filename={sourcePath.split("/").at(-1)} language={language} />
        <p className="doc-links">{target.startsWith(SITE) && <a className="text-link" href={target.slice(SITE.length)}>Registry JSON</a>}<a className="text-link" href={`${REPOSITORY}/blob/main/${sourcePath}`}>GitHub</a></p>
      </section>}

      {related.length > 0 && <section aria-labelledby="related-title">
        <h2 id="related-title">Related</h2>
        <ul className="doc-related">{related.map(item => <li key={item.slug}><Link href={chartHref(item.slug)} prefetch={false}><span>{item.name}</span><span>{item.description}</span></Link></li>)}</ul>
      </section>}

      <DocPager href={`/components/${slug}`} />
    </article>
    <aside className="doc-toc">
      <ScrollSpy items={sections} label="On this page" offset={48} compact />
    </aside>
  </div>
}
