import { getBlockKinds, getCatalog } from "@/lib/catalog"
import { categories } from "@/lib/component-meta"
import { SocialPreview, socialImage } from "@/lib/social-preview"

export const dynamic = "force-static"
export const dynamicParams = false

const blocksSummary = "Whole pages and sections built from wlkr/ui components, with every file and a one-line install."

export async function generateStaticParams() {
  return [
    ...(await getCatalog()).map(entry => ({ file: `${entry.slug}.png` })),
    { file: "blocks.png" },
    ...getBlockKinds().map(kind => ({ file: `blocks-${kind.id}.png` })),
  ]
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  if (file === "blocks.png") return socialImage(<SocialPreview kind="entry" name="Blocks" summary={blocksSummary} />)
  const kind = getBlockKinds().find(item => `blocks-${item.id}.png` === file)
  if (kind) return socialImage(<SocialPreview kind="entry" eyebrow="Blocks" name={kind.name} summary={blocksSummary} />)
  const entry = (await getCatalog()).find(item => `${item.slug}.png` === file)
  if (!entry) return socialImage(<SocialPreview kind="home" />)
  const category = categories.find(item => item.id === entry.category)
  const command = entry.registry === false ? undefined : `npx shadcn@latest add @wlkr/${entry.slug}`
  return socialImage(<SocialPreview kind="entry" eyebrow={category?.name} name={entry.name} summary={entry.description} command={command} />)
}
