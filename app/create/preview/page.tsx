import type { Metadata } from "next"
import { FontFaces } from "@/components/workbench/font-faces"
import { Collage } from "./collage"

/** The page Create's canvas frames. The parent page writes the palette into it, as a project would after Get Code. */
export const metadata: Metadata = {
  title: "Create canvas",
  alternates: { canonical: "https://ui.wlkr.si/create" },
  robots: { index: false },
}

export default function CreatePreview() {
  return <>
    <FontFaces />
    <Collage />
  </>
}
