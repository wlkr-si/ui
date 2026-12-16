import type { Metadata } from "next"
import { AnimationRoom } from "@/components/animation-room"

export const metadata: Metadata = {
  title: "Animation room",
  description: "Tune the liquid Open Lens motion and logo hover.",
  alternates: { canonical: "https://ui.wlkr.si/animation" },
  openGraph: { type: "website", url: "https://ui.wlkr.si/animation", siteName: "wlkr/ui", title: "Animation room", description: "Tune the liquid Open Lens motion and logo hover.", images: [{ url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "wlkr/ui" }] },
  twitter: { card: "summary_large_image", title: "Animation room", description: "Tune the liquid Open Lens motion and logo hover.", images: ["/opengraph-image"] },
}

import { DocPageHeader, DocPager } from "@/components/docs/page-header"

const markdown = "# Animation room\n\nTune the liquid Open Lens motion and the logo hover, then copy a link that reproduces the frame.\n\nOpen it at https://ui.wlkr.si/animation. Settings live in the link; nothing changes the studio's home page.\n"

export default function Animation() {
  return <div className="doc">
    <article className="doc-article" data-wide>
      <DocPageHeader href="/animation" title="Animation room" lede={<>Tune the liquid Open Lens motion and the logo hover, then copy a link that reproduces the frame.</>} markdown={markdown} />
      {/* Share links end in #animation, so the tool keeps that id. */}
      <div id="animation" className="doc-tool" tabIndex={-1}><AnimationRoom /></div>
      <DocPager href="/animation" />
    </article>
  </div>
}
