import Link from "next/link"
import { Showcase, ShowcaseBody, ShowcaseHero, ShowcaseNav, showcaseAnchor } from "@/components/showcase/showcase"
import { ApiTables, BehaviourNotes, exampleSource, hasApi, rich } from "@/components/docs/component-sections"
import { InstallCommand } from "@/components/docs/install-command"
import { PaletteNote } from "@/components/docs/palette-note"
import { getCatalog, installTarget, REPOSITORY, SITE } from "@/lib/catalog"
import { chartTabs } from "@/lib/charts"
import { demos } from "@/lib/catalog-demos"
import { examples } from "@/lib/catalog-examples"
import type { CatalogEntry } from "@/lib/component-meta"
import { Button } from "@/registry/wlkr/button"
import { TooltipProvider } from "@/registry/wlkr/tooltip"
import { ExampleCard } from "./example-card"
import s from "./charts.module.css"

type Tab = (typeof chartTabs)[number]

/** A part's examples, from the same meta and example files its component page reads. A part with none shows its demo. */
async function loadExamples(entry: CatalogEntry) {
  const list = entry.examples ?? []
  if (!list.length) {
    const path = `components/demos/${entry.slug}-demo.tsx`
    return [{ id: "demo", title: entry.name, description: entry.description, file: `${entry.slug}-demo.tsx`, Component: demos[entry.slug], ...(await exampleSource(path)) }]
  }
  return Promise.all(list.map(async example => ({
    ...example,
    file: `${entry.slug}-${example.id}.tsx`,
    Component: examples[entry.slug][example.id],
    ...(await exampleSource(`components/examples/${entry.slug}/${example.id}.tsx`)),
  })))
}

/** /charts and /charts/<tab>: hero, a tab per chart type, then each part's examples and its reference. */
export async function ChartsPage({ tab }: { tab: Tab }) {
  const catalog = await getCatalog()
  const entries = tab.slugs.map(slug => catalog.find(entry => entry.slug === slug)).filter(entry => entry !== undefined)
  const parts = await Promise.all(entries.map(async entry => ({ entry, examples: await loadExamples(entry) })))
  const links = chartTabs.map(item => ({ href: `/charts/${item.id}#charts`, label: item.name, current: item.id === tab.id }))

  return <Showcase>
    <ShowcaseHero
      announcement={{ href: "/installation", label: "Set up the registry once, then add any chart" }}
      title="Charts that read at a glance"
      lede="Bars, lines, rings and grids drawn as marks and nothing else. Every chart answers the pointer and the keyboard, and copies into your project as source."
      actions={<>
        <Button asChild size="lg"><Link href="#charts">Browse charts</Link></Button>
        <Button asChild size="lg" variant="ghost"><Link href="/system#charts" prefetch={false}>Chart rules</Link></Button>
      </>}
    />
    <ShowcaseNav id="charts" label="Chart types" links={links} />
    <TooltipProvider>
      <ShowcaseBody className={s.body}>
        {parts.map(({ entry, examples: list }) => <section key={entry.slug} id={entry.slug} className={`${s.part} ${showcaseAnchor}`} aria-labelledby={`${entry.slug}-title`}>
          <header className={s.partHead}>
            <h2 id={`${entry.slug}-title`}>{entry.name}</h2>
            <p>{entry.description}</p>
            {!entry.system && <PaletteNote />}
          </header>

          <div className={s.grid} data-wide={tab.wide || undefined} data-count={list.length}>
            {list.map(({ id, title, description, file, code, markup, Component }) => <ExampleCard
              key={id}
              id={`${entry.slug}-${id}`}
              name={entry.name}
              title={title}
              description={rich(description)}
              file={file}
              code={code}
              markup={markup}
            ><Component /></ExampleCard>)}
          </div>

          <div className={s.reference}>
            <section aria-labelledby={`${entry.slug}-install`}>
              <h3 id={`${entry.slug}-install`}>Installation</h3>
              <InstallCommand target={installTarget(entry)} />
            </section>
            {hasApi(entry) && <section aria-labelledby={`${entry.slug}-props`}>
              <h3 id={`${entry.slug}-props`}>Props</h3>
              <ApiTables entry={entry} heading="h4" />
            </section>}
            {entry.notes.length > 0 && <section aria-labelledby={`${entry.slug}-a11y`}>
              <h3 id={`${entry.slug}-a11y`}>Accessibility and behaviour</h3>
              <BehaviourNotes entry={entry} />
            </section>}
            <p className={s.links}>
              {installTarget(entry).startsWith(SITE) && <a href={installTarget(entry).slice(SITE.length)}>Registry JSON</a>}
              <a href={`${REPOSITORY}/blob/main/${entry.source ?? `registry/wlkr/${entry.slug}.tsx`}`}>Source on GitHub</a>
            </p>
          </div>
        </section>)}
      </ShowcaseBody>
    </TooltipProvider>
  </Showcase>
}
