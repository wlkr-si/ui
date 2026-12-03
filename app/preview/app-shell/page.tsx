import type { Metadata } from "next"
import Script from "next/script"
import { AppShellDemo } from "@/components/demos/app-shell-demo"

export const metadata: Metadata = { title: "App shell, full screen", robots: { index: false } }

// Static export serves one markup to every visitor, so an explicit ?theme= is read in the browser.
const previewTheme = `
  (() => {
    const theme = new URLSearchParams(location.search).get("theme")
    if (theme === "light" || theme === "dark") document.documentElement.classList.toggle("dark", theme === "dark")
  })()
`

export default function AppShellPreview() {
  return <>
    <Script id="app-shell-preview-theme">{previewTheme}</Script>
    <AppShellDemo fullScreen />
  </>
}
