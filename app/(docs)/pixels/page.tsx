import type { Metadata } from "next"
import { PixelPlayground } from "@/components/pixel-playground"

// The social image stays in app/pixels/opengraph-image.tsx, outside the (docs) group: inside a group Next adds a hash to its address.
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
    images: [{ url: "/pixels/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "Pixels tool preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixels",
    description: "Draw, resize, colour, share and download a pixel mask.",
    images: [{ url: "/pixels/opengraph-image", alt: "Pixels tool preview" }],
  },
}

import { DocPageHeader, DocPager } from "@/components/docs/page-header"

const markdown = "# Pixels\n\nDraw a pixel mask, resize it, colour it, then share a link or download it as SVG or PNG.\n\nOpen it at https://ui.wlkr.si/pixels. A share link has the form `/pixels?mask=<token>#pixels`; nothing is saved to a server.\n\nThe Pixels CLI turns a dot and hash grid file into a link, JSON or SVG: https://github.com/wlkr-si/ui/blob/main/README.md#pixels-cli\n"

export default function Pixels() {
  return <div className="doc">
    <article className="doc-article">
      <DocPageHeader href="/pixels" title="Pixels" lede={<>Draw a pixel mask, resize it, colour it, then share a link or download it as SVG or PNG. <a className="text-link" href="https://github.com/wlkr-si/ui/blob/main/README.md#pixels-cli">Use the CLI</a>.</>} markdown={markdown} />
      {/* Share links end in #pixels, so the tool keeps that id. */}
      <div id="pixels" className="doc-tool" tabIndex={-1}><PixelPlayground focused /></div>
      <DocPager href="/pixels" />
    </article>
  </div>
}
