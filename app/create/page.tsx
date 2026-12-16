import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-chrome"
import { WorkbenchPage } from "@/components/workbench/workbench-page"
import { getBlocks } from "@/lib/catalog"
import { Create } from "./create"

const description = "Swap the palette, keep the rules: choose an accent, gray, chart colours, radius and fonts, then take the theme home."

export const metadata: Metadata = {
  title: "Create",
  description,
  alternates: { canonical: "https://ui.wlkr.si/create" },
  openGraph: { type: "website", url: "https://ui.wlkr.si/create", siteName: "wlkr/ui", title: "Create", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "wlkr/ui" }] },
  twitter: { card: "summary_large_image", title: "Create", description, images: ["/opengraph-image"] },
}

export default function CreatePage() {
  // Only system blocks reach the canvas: Create shows nothing that does not follow the palette.
  const views = getBlocks().filter(block => block.system).map(block => ({ slug: block.slug, name: block.name }))
  return <WorkbenchPage header={<SiteHeader newButton={false} />} id="create">
    <h1 className="sr-only">Create</h1>
    <Create views={views} />
  </WorkbenchPage>
}
