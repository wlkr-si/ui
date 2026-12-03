import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Script from "next/script"
import { getTemplates, SITE } from "@/lib/catalog"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return getTemplates().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = getTemplates().find(item => item.slug === slug)
  if (!entry) return {}
  return { title: entry.name, alternates: { canonical: `${SITE}/templates/${slug}` }, robots: { index: false } }
}

// Static export serves the same markup to every preview URL. Read explicit overrides in the browser.
const previewTheme = `
  (() => {
    const theme = new URLSearchParams(location.search).get("theme")
    if (theme === "light" || theme === "dark") document.documentElement.classList.toggle("dark", theme === "dark")
  })()
`

export default async function FullScreenPreview({ params }: Props) {
  const { slug } = await params
  const template = getTemplates().find(item => item.slug === slug)
  if (!template) notFound()
  const { Page } = template
  return <>
    <Script id="template-preview-theme">{previewTheme}</Script>
    <Page />
  </>
}
