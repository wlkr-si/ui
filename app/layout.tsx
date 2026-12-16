import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import "./stylex.css"
const geist = localFont({ src: "../public/fonts/geist-latin-wght-normal.woff2", variable: "--font-geist-sans", display: "swap" })
export const metadata: Metadata = {
  metadataBase: new URL("https://ui.wlkr.si"),
  title: { default: "wlkr/ui", template: "%s — wlkr/ui" },
  description: "React components, a shadcn registry, pixel art and colour contrast tools.",
  alternates: { canonical: "https://ui.wlkr.si/" },
  openGraph: {
    type: "website",
    url: "https://ui.wlkr.si/",
    siteName: "wlkr/ui",
    title: "wlkr/ui",
    description: "React components, a shadcn registry, pixel art and colour contrast tools.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "wlkr/ui component gallery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "wlkr/ui",
    description: "React components, a shadcn registry, pixel art and colour contrast tools.",
    images: [{ url: "/opengraph-image", alt: "wlkr/ui component gallery" }],
  },
}
// Edge to edge on phones, with the status bar in the page colour for each scheme (surface-page in lib/tokens.ts).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#010101" },
  ],
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{const t=localStorage.getItem('wlkr-theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches));const n=navigator;document.documentElement.dataset.wlkrPlatform=/mac|iphone|ipad|ipod/i.test(n.userAgentData?.platform||n.platform||n.userAgent)?'apple':'other'}catch{}`}} /></head><body className={`${geist.variable} antialiased`}>{children}</body></html>
}
