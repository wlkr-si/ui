import { SiteFooter } from "@/registry/wlkr/site-footer"

const links = [
  { label: "Docs", href: "https://ui.wlkr.si/docs" },
  { label: "Changelog", href: "https://ui.wlkr.si/docs/changelog" },
  { label: "GitHub", href: "https://github.com/wlkr-si/ui" },
]

export default function SiteFooterLinks() {
  return <SiteFooter links={links} />
}
