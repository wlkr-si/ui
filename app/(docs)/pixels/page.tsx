import type { Metadata } from "next"
import { shareImage } from "@/lib/share-image"
import { PixelPlayground } from "@/components/pixel-playground"

const image = shareImage("/pixels/opengraph-image", "Pixels, a wlkr/ui tool for drawing pixel masks")

export const metadata: Metadata = {
  title: "Pixels",
  description: "Draw, resize, colour, share and download a pixel mask.",
  alternates: { canonical: "https://ui.wlkr.si/pixels" },
  openGraph: {
    type: "website",
    url: "https://ui.wlkr.si/pixels",
    siteName: "wlkr/ui",
    title: "Pixels",
    description: "Draw, resize, colour, share and download a pixel mask.",
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixels",
    description: "Draw, resize, colour, share and download a pixel mask.",
    images: [image],
  },
}

import { DocPageHeader, DocPager } from "@/components/docs/page-header"

const markdown = "# Pixels\n\nDraw a pixel mask, resize it, colour it, then share a link or download it as SVG or PNG.\n\nOpen it at https://ui.wlkr.si/pixels. A share link has the form `/pixels?mask=<token>#pixels`; nothing is saved to a server.\n\nThe Pixels CLI turns a dot and hash grid file into a link, JSON or SVG: https://github.com/wlkr-si/ui/blob/main/README.md#pixels-cli\n"

export default function Pixels() {
  return <div className="doc">
    <article className="doc-article">
      <DocPageHeader href="/pixels" title="Pixels" lede={<>Draw a pixel mask, resize it, colour it, then share a link or download it as SVG or PNG. <a className="text-link" href="https://github.com/wlkr-si/ui/blob/main/README.md#pixels-cli">Use the CLI</a>.</>} markdown={markdown} />
      <div id="pixels" className="doc-tool" tabIndex={-1}><PixelPlayground focused /></div>
      <DocPager href="/pixels" />
    </article>
  </div>
}
