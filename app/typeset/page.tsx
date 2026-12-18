import type { Metadata } from "next"
import { homeShareImage } from "@/lib/share-image"
import { SiteHeader } from "@/components/site-chrome"
import { WorkbenchPage } from "@/components/workbench/workbench-page"
import { Typeset } from "./typeset"

const description = "Tune long-form text on a live article, then take the settings home as CSS for the typography item."

export const metadata: Metadata = {
  title: "Typeset",
  description,
  alternates: { canonical: "https://ui.wlkr.si/typeset" },
  openGraph: { type: "website", url: "https://ui.wlkr.si/typeset", siteName: "wlkr/ui", title: "Typeset", description, images: [homeShareImage] },
  twitter: { card: "summary_large_image", title: "Typeset", description, images: [homeShareImage] },
}

export default function TypesetPage() {
  return <WorkbenchPage header={<SiteHeader newButton={false} />} id="typeset">
    <h1 className="sr-only">Typeset</h1>
    <Typeset />
  </WorkbenchPage>
}
