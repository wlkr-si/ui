import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlocksPage } from "@/components/blocks/blocks-page"
import { getBlockKinds, getBlocksOfKind, SITE } from "@/lib/catalog"

/** /blocks/<kind>: every block of one kind. The segment is named [name] because /blocks/<block>/preview shares it. */
type Props = { params: Promise<{ name: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return getBlockKinds().map(kind => ({ name: kind.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const kind = getBlockKinds().find(item => item.id === name)
  if (!kind) return {}
  const url = `${SITE}/blocks/${kind.id}`
  const title = `${kind.name} blocks`
  const description = `${kind.name} blocks built from wlkr/ui components, live at three screen sizes, with every file and a one-line install.`
  const image = { url: `/og/blocks-${kind.id}.png`, width: 1200, height: 630, alt: `wlkr/ui ${title.toLowerCase()}` }
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: `${title} — wlkr/ui`, description, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} — wlkr/ui`, description, images: [image] },
  }
}

export default async function BlockKindPage({ params }: Props) {
  const { name } = await params
  const kind = getBlockKinds().find(item => item.id === name)
  if (!kind) notFound()
  return <BlocksPage kind={kind.id} blocks={getBlocksOfKind(kind.id)} />
}
