import type { Metadata } from "next"
import Script from "next/script"
import { Suspense } from "react"
import { DataHarness } from "./harness"

export const metadata: Metadata = { title: "Dashboard, worst case", robots: { index: false } }

// Static export serves one markup to every visitor, so an explicit ?theme= is read in the browser.
const previewTheme = `
  (() => {
    const params = new URLSearchParams(location.search)
    const theme = params.get("theme")
    if (theme === "light" || theme === "dark") document.documentElement.classList.toggle("dark", theme === "dark")
    if (params.get("dir") === "rtl") document.documentElement.dir = "rtl"
  })()
`

/** Development harness: the Dashboard template fed demo, worst-case, empty and single-item data. Not part of the template. */
export default function DashboardDataPreview() {
  return <>
    <Script id="dashboard-preview-theme">{previewTheme}</Script>
    <Suspense><DataHarness /></Suspense>
  </>
}
