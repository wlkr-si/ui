import { fontFaceCss } from "@/lib/fonts"

/** Declares every hosted family once (React hoists and de-duplicates the style). Declaring fetches nothing:
 *  the browser downloads a file only when text on the page uses its family. */
export function FontFaces() {
  return <style href="wlkr-site-fonts" precedence="default">{fontFaceCss}</style>
}
