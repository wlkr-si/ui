import type { Metadata } from "next"
import { shareImage } from "@/lib/share-image"
import { BlocksPage } from "@/components/blocks/blocks-page"
import { getFeaturedBlocks, SITE } from "@/lib/catalog"

const description = "Whole pages and sections built from wlkr/ui components, live at three screen sizes, with every file and a one-line install."
const image = shareImage("/og/blocks.png", "wlkr/ui blocks")
export const metadata: Metadata = {
  title: "Blocks",
  description,
  alternates: { canonical: `${SITE}/blocks` },
  openGraph: { type: "website", url: `${SITE}/blocks`, title: "Blocks — wlkr/ui", description, images: [image] },
  twitter: { card: "summary_large_image", title: "Blocks — wlkr/ui", description, images: [image] },
}

export default function Blocks() {
  return <BlocksPage blocks={getFeaturedBlocks()} />
}
