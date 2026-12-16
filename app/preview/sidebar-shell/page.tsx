import type { Metadata } from "next"
import Script from "next/script"
import { Suspense } from "react"
import { DataHarness } from "./harness"

export const metadata: Metadata = { title: "Sidebar shell, worst case", robots: { index: false } }

// Static export serves one markup to every visitor, so an explicit ?theme= is read in the browser.
const previewTheme = `
  (() => {
    const theme = new URLSearchParams(location.search).get("theme")
    if (theme === "light" || theme === "dark") document.documentElement.classList.toggle("dark", theme === "dark")
  })()
`

/** Development harness: the Sidebar shell block fed demo, worst-case, single and empty data. Not part of the block. */
export default function SidebarShellDataPreview() {
  return <>
    <Script id="sidebar-shell-preview-theme">{previewTheme}</Script>
    <Suspense><DataHarness /></Suspense>
  </>
}
