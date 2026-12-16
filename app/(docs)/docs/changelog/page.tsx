import type { Metadata } from "next"
import { SITE } from "@/lib/catalog"
import { readChangelog } from "@/lib/docs-content"
import { DocPageHeader, DocPager } from "@/components/docs/page-header"
import { Markdown } from "@/components/docs/markdown"

const description = "Every wlkr/ui release, newest first: what is new, what changed and what to update."
export const metadata: Metadata = {
  title: "Changelog",
  description,
  alternates: { canonical: `${SITE}/docs/changelog` },
  openGraph: { type: "article", url: `${SITE}/docs/changelog`, siteName: "wlkr/ui", title: "Changelog — wlkr/ui", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "wlkr/ui component gallery" }] },
}

const anchor = (version: string) => "v" + version.replace(/[^0-9a-z]+/gi, "-")
const longDate = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : date

export default async function Changelog() {
  const { markdown, releases } = await readChangelog()
  return <div className="doc">
    <article className="doc-article doc-prose">
      <DocPageHeader href="/docs/changelog" title="Changelog" lede={description} markdown={markdown} />
      {releases.map(release => <section key={release.version} id={anchor(release.version)} aria-labelledby={`${anchor(release.version)}-title`}>
        <h2 id={`${anchor(release.version)}-title`}>{release.version}</h2>
        {release.date && <p className="doc-release-date"><time dateTime={release.date}>{longDate(release.date)}</time></p>}
        <Markdown source={release.body} bare />
      </section>)}
      <DocPager href="/docs/changelog" />
    </article>
  </div>
}
