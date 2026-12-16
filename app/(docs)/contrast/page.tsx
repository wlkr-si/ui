import type { Metadata } from "next"
import { ContrastTool } from "@/components/contrast-tool"

// The social image stays in app/contrast/opengraph-image.tsx, outside the (docs) group: inside a group Next adds a hash to its address.
export const metadata: Metadata = {
  title: "Contrast",
  description: "Check text and background colour contrast against WCAG 2.2 thresholds.",
  alternates: { canonical: "https://ui.wlkr.si/contrast" },
  openGraph: {
    type: "website",
    url: "https://ui.wlkr.si/contrast",
    siteName: "wlkr/ui",
    title: "Contrast",
    description: "Check text and background colour contrast against WCAG 2.2 thresholds.",
    images: [{ url: "/contrast/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "Contrast tool preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contrast",
    description: "Check text and background colour contrast against WCAG 2.2 thresholds.",
    images: [{ url: "/contrast/opengraph-image", alt: "Contrast tool preview" }],
  },
}

import { DocPageHeader, DocPager } from "@/components/docs/page-header"

const markdown = "# Contrast\n\nCheck a text colour against its background with the WCAG 2.2 thresholds, and pick a nearby text colour that passes AA.\n\nOpen it at https://ui.wlkr.si/contrast. The page address carries both colours, so a check can be shared.\n\nThe Contrast CLI gives the same ratios in a terminal: https://github.com/wlkr-si/ui/blob/main/README.md#contrast-cli\n"

export default function ContrastPage() {
  return <div className="doc">
    <article className="doc-article">
      <DocPageHeader href="/contrast" title="Contrast" lede={<>Check a text colour against its background with the WCAG 2.2 thresholds, and pick a nearby text colour that passes AA. <a className="text-link" href="https://github.com/wlkr-si/ui/blob/main/README.md#contrast-cli">Use the CLI</a>.</>} markdown={markdown} />
      {/* Share links end in #contrast, so the tool keeps that id. */}
      <div id="contrast" className="doc-tool" tabIndex={-1}><ContrastTool /></div>
      <DocPager href="/contrast" />
    </article>
  </div>
}
