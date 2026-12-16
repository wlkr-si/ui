import Link from "next/link"
import { Showcase, ShowcaseBody, ShowcaseHero, ShowcaseNav } from "@/components/showcase/showcase"
import { getBlockKinds } from "@/lib/catalog"
import type { BlockEntry, BlockKind } from "@/lib/component-meta"
import { Button } from "@/registry/wlkr/button"
import { BlockViewer } from "./block-viewer"
import { loadBlock } from "./load"
import s from "./blocks.module.css"

/** The address of the "browse all" button: the first kind that has blocks, as on the reference. */
export function browseAllHref() {
  const first = getBlockKinds()[0]
  return first ? `/blocks/${first.id}` : "/blocks"
}

/** /blocks and /blocks/<kind>: hero, tabs by kind, then one viewer per block. */
export async function BlocksPage({ kind, blocks }: { kind?: BlockKind; blocks: BlockEntry[] }) {
  const views = await Promise.all(blocks.map(loadBlock))
  const links = [
    { href: "/blocks#blocks", label: "Featured", current: !kind },
    ...getBlockKinds().map(item => ({ href: `/blocks/${item.id}#blocks`, label: item.name, current: item.id === kind })),
  ]
  const browseAll = browseAllHref()
  return <Showcase>
    <ShowcaseHero
      announcement={{ href: "/installation", label: "Set up the registry once, then add any block" }}
      title="Start from a whole screen"
      lede="Pages and sections made only from wlkr/ui components. See each one live at any size, read every file and install it as source with one line."
      actions={<>
        <Button asChild size="lg"><Link href="#blocks">Browse blocks</Link></Button>
        <Button asChild size="lg" variant="ghost"><Link href="/components" prefetch={false}>View components</Link></Button>
      </>}
    />
    <ShowcaseNav
      id="blocks"
      label="Kinds of block"
      links={links}
      end={<Button asChild size="sm" variant="secondary"><Link href={browseAll} prefetch={false}>Browse all blocks</Link></Button>}
    />
    <ShowcaseBody>
      {views.map(view => <BlockViewer key={view.slug} block={view} />)}
      {!kind && <div className={s.more}>
        <Button asChild variant="secondary"><Link href={browseAll} prefetch={false}>Browse more blocks</Link></Button>
      </div>}
    </ShowcaseBody>
  </Showcase>
}
