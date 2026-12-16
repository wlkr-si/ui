import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Script from "next/script"
import { getBlock, getBlocks, SITE } from "@/lib/catalog"

/** The bare block, full screen. The viewer frames this page; "Open full screen" opens it in a tab. */
type Props = { params: Promise<{ name: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return getBlocks().map(({ slug }) => ({ name: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const block = getBlock(name)
  if (!block) return {}
  return { title: block.name, alternates: { canonical: `${SITE}/blocks/${block.kind}` }, robots: { index: false } }
}

// The root layout sets the theme once. A preview also follows the site's theme while it is open beside it
// (the toggle writes localStorage, which fires "storage" here), unless ?theme= pins one.
const previewTheme = `
  (() => {
    const root = document.documentElement
    const pinned = new URLSearchParams(location.search).get("theme")
    const apply = dark => { root.classList.toggle("dark", dark); root.style.colorScheme = dark ? "dark" : "light" }
    if (pinned === "light" || pinned === "dark") return apply(pinned === "dark")
    const scheme = matchMedia("(prefers-color-scheme: dark)")
    const sync = () => {
      let stored = null
      try { stored = localStorage.getItem("wlkr-theme") } catch {}
      apply(stored === "dark" || (stored !== "light" && scheme.matches))
    }
    addEventListener("storage", event => { if (event.key === "wlkr-theme" || event.key === null) sync() })
    scheme.addEventListener("change", sync)
  })()
`

export default async function BlockPreview({ params }: Props) {
  const { name } = await params
  const block = getBlock(name)
  if (!block) notFound()
  const { Page } = block
  return <>
    <Script id="block-preview-theme">{previewTheme}</Script>
    <Page />
  </>
}
